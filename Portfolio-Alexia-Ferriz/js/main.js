/* Construit la page à partir de js/data.js */
(function () {
  var D = window.PORTFOLIO, C = window.SITE_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  /* En-tête / profil */
  var p = D.profile;
  document.title = D.site.title;
  $("brand").textContent = p.name;
  $("hero-tagline").textContent = p.tagline;
  $("hero-name").textContent = p.fullName;
  $("hero-sub").textContent = p.subtitle;
  $("hero-photo").src = p.photo;
  $("hero-photo").alt = p.photoAlt;
  $("about-text").textContent = p.about;
  $("info-loc").textContent = p.location;
  $("info-mail").textContent = p.email;
  $("info-mail").href = "mailto:" + p.email;
  $("info-phone").textContent = p.phone;
  $("info-phone").href = "tel:" + p.phone.replace(/[^\d+]/g, "");

  /* Compétences */
  D.skills.forEach(function (g) {
    var ul = el("ul");
    g.items.forEach(function (s) {
      var dots = "●".repeat(s.level) + "○".repeat(5 - s.level);
      ul.appendChild(el("li", {}, [
        el("span", { text: s.name }),
        el("span", { class: "level", text: dots, "aria-label": "Niveau " + s.level + " sur 5" })
      ]));
    });
    $("skills").appendChild(el("div", { class: "card skill-group" }, [el("h3", { text: g.group }), ul]));
  });

  /* Formations */
  D.education.forEach(function (e) {
    $("education").appendChild(el("li", {}, [
      el("span", { class: "period", text: e.period }),
      el("h3", { text: e.title }),
      el("p", { class: "school", text: e.school }),
      el("p", { text: e.text })
    ]));
  });

  /* Stages */
  D.internships.forEach(function (s) {
    var ul = el("ul");
    s.tasks.forEach(function (t) { ul.appendChild(el("li", { text: t })); });
    $("internships").appendChild(el("article", { class: "card stage" }, [
      el("span", { class: "badge", text: s.label }),
      el("h3", { text: s.title }),
      el("p", { class: "meta", text: s.company + " · " + s.place + " · " + s.period }),
      el("p", { text: s.text }),
      ul
    ]));
  });

  /* Projets + filtres */
  var cats = ["Tous"];
  D.projects.forEach(function (pr) { if (cats.indexOf(pr.category) < 0) cats.push(pr.category); });
  var cards = [];
  D.projects.forEach(function (pr) {
    var img = el("img", { src: pr.image, alt: pr.imageAlt || pr.title, loading: "lazy" });
    var thumb = el("button", { class: "thumb", type: "button", "aria-label": "Agrandir : " + pr.title }, [img]);
    thumb.addEventListener("click", function () { openLightbox(pr.image, pr.imageAlt || pr.title); });
    var tags = el("div", { class: "tags" });
    pr.tags.forEach(function (t) { tags.appendChild(el("span", { class: "tag", text: t })); });
    var card = el("article", { class: "project" }, [
      thumb,
      el("div", { class: "body" }, [el("h3", { text: pr.title }), el("p", { text: pr.text }), tags])
    ]);
    card.dataset.category = pr.category;
    cards.push(card);
    $("projects").appendChild(card);
  });
  cats.forEach(function (c, i) {
    var b = el("button", { type: "button", class: "filter-btn" + (i === 0 ? " active" : ""), text: c });
    b.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      cards.forEach(function (card) { card.hidden = !(c === "Tous" || card.dataset.category === c); });
    });
    $("filters").appendChild(b);
  });

  /* Certifications */
  D.certifications.forEach(function (c) {
    var sub = [c.issuer, c.date].filter(Boolean).join(" · ");
    $("certs").appendChild(el("a", { class: "cert", href: c.image, target: "_blank", rel: "noopener" }, [
      el("img", { src: c.image, alt: c.alt || c.title, loading: "lazy" }),
      el("div", {}, [el("h3", { text: c.title }), sub ? el("span", { text: sub }) : null])
    ]));
  });

  /* Veille */
  D.watch.items.forEach(function (w) {
    var a = el("a", { href: w.url, target: "_blank", rel: "noopener", text: w.title });
    $("watch").appendChild(el("article", { class: "card watch" }, [
      el("span", { class: "theme", text: D.watch.theme + " · " + w.date }),
      el("h3", {}, [a]),
      el("span", { class: "src", text: w.source }),
      el("p", { text: w.summary })
    ]));
  });

  /* CV */
  $("cv-link").href = D.cv.file;
  $("cv-frame").src = D.cv.file;

  /* Pied de page */
  $("foot-name").textContent = p.name;
  $("foot-note").textContent = D.site.footerNote;
  $("lnk-linkedin").href = D.links.linkedin;
  $("lnk-github").href = D.links.github;
  $("foot-copy").textContent = "© " + D.site.year + " " + p.name + ". Tous droits réservés.";

  /* Menu mobile */
  $("burger").addEventListener("click", function () {
    var open = $("menu").classList.toggle("open");
    $("burger").setAttribute("aria-expanded", open);
  });
  $("menu").addEventListener("click", function () { $("menu").classList.remove("open"); });

  /* Visionneuse d'image */
  function openLightbox(src, alt) {
    var box = el("div", { class: "lightbox", role: "dialog", "aria-label": alt }, [el("img", { src: src, alt: alt })]);
    var close = function () { box.remove(); document.removeEventListener("keydown", esc); };
    var esc = function (e) { if (e.key === "Escape") close(); };
    box.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    document.body.appendChild(box);
  }

  /* Formulaire de contact */
  var form = $("contact-form"), status = $("form-status");
  function say(msg, ok) { status.textContent = msg; status.className = "status " + (ok ? "ok" : "err"); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form);
    if (f.get("website")) return; /* anti-robot */
    var name = (f.get("name") || "").trim(), email = (f.get("email") || "").trim(),
        subject = (f.get("subject") || "").trim() || "Contact depuis le portfolio",
        message = (f.get("message") || "").trim();
    if (!name || !email || !message) return say("Merci de remplir les champs obligatoires.", false);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say("Adresse e-mail invalide.", false);

    if (C.formEndpoint) {
      fetch(C.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: f })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); say("Message envoyé, merci !", true); })
        .catch(function () { say("L'envoi a échoué. Écrivez-moi directement à " + p.email, false); });
    } else {
      var body = "Nom : " + name + "\nE-mail : " + email + "\n\n" + message;
      window.location.href = "mailto:" + p.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      say("Votre messagerie va s'ouvrir pour finaliser l'envoi.", true);
    }
  });

  /* Cookies (choix mémorisé dans le navigateur) */
  var KEY = "cookie-consent", banner = $("cookie");
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} banner.hidden = true; }
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (!saved) banner.hidden = false;
  $("cookie-yes").addEventListener("click", function () { store("accepted"); });
  $("cookie-no").addEventListener("click", function () { store("refused"); });
  $("cookie-manage").addEventListener("click", function () { banner.hidden = false; });
})();
