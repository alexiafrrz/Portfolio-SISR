/* ============================================================
   CONTENU DU PORTFOLIO — c'est LE fichier à modifier.
   Changez les textes ici, enregistrez, rechargez la page.
   ============================================================ */
window.PORTFOLIO = {
  site: {
    title: "FERRIZ ALEXIA — Portfolio BTS SIO SISR",
    year: 2026,
    footerNote: "Portfolio BTS SIO SISR, session 2026."
  },

  profile: {
    name: "Alexia Ferriz",
    fullName: "FERRIZ ALEXIA",
    tagline: "BTS SIO — Option SISR",
    subtitle: "Étudiante en BTS SIO option SISR",
    photo: "assets/hero.jpg",
    photoAlt: "Photo de profil d'Alexia Ferriz",
    about:
      "Actuellement étudiante en BTS SIO (Services Informatiques aux Organisations), option SISR (Solutions d’Infrastructure, Systèmes et Réseaux), je m’intéresse à l’administration des systèmes et réseaux, à la maintenance informatique et à la cybersécurité. Mes expériences professionnelles m’ont permis de développer mon autonomie, ma rigueur, mon sens du relationnel et ma capacité à travailler en équipe. Curieuse, sérieuse et motivée, je souhaite approfondir mes connaissances et évoluer dans le domaine de l’informatique. À travers ce portfolio, je vous invite à découvrir mon parcours, mes compétences, mes expériences professionnelles ainsi que les différents projets réalisés au cours de ma formation.",
    location: "Perpignan, Occitanie",
    email: "alexia.ferriz.pro@gmail.com",
    phone: "07.69.45.83.11"
  },

  links: {
    linkedin: "https://www.linkedin.com/in/alexia-ferriz",
    github: "https://github.com/votre-compte" // <- à remplacer par votre vrai compte GitHub
  },

  /* Niveau : de 1 à 5 */
  skills: [
    { group: "Systèmes", items: [
      { name: "Windows Server", level: 4 },
      { name: "Active Directory", level: 4 },
      { name: "Debian / Linux", level: 4 }
    ]},
    { group: "Réseaux", items: [
      { name: "VLAN & routage", level: 4 },
      { name: "pfSense", level: 3 }
    ]},
    { group: "Sécurité", items: [
      { name: "RGPD", level: 4 },
      { name: "VPN", level: 3 }
    ]},
    { group: "Supervision", items: [
      { name: "GLPI", level: 4 },
      { name: "Zabbix", level: 3 }
    ]}
  ],

  education: [
    {
      period: "2025 - 2027",
      title: "BTS Services Informatiques aux Organisations (SIO) – Option SISR",
      school: "Lycée Jean Lurçat – Perpignan",
      text: "Le BTS SIO, option SISR (Solutions d’Infrastructure, Systèmes et Réseaux), est une formation de deux ans spécialisée dans l’administration, la maintenance et la sécurisation des infrastructures informatiques. Cette formation me permet de développer des compétences en administration des serveurs Windows et Linux, configuration des équipements réseau, virtualisation, cybersécurité, supervision des infrastructures et assistance aux utilisateurs. À travers différents projets techniques et stages en entreprise, je mets en pratique mes connaissances et développe mon autonomie, ma rigueur et mes capacités de résolution des incidents informatiques."
    }
  ],

  internships: [
    {
      label: "Stage 1",
      title: "Technicien systèmes et réseaux",
      company: "PHENIXPC GAMING",
      place: "Perpignan, Occitanie",
      period: "19 mai 2026 - 20 juin 2026",
      text: "Ce stage m’a permis de mettre en pratique mes connaissances en administration des systèmes et réseaux, en maintenance informatique et en assistance aux utilisateurs. J’ai participé à l’assemblage et à la configuration de postes informatiques, au diagnostic des pannes matérielles et logicielles, ainsi qu’au dépannage des clients. Cette expérience professionnelle m’a permis de renforcer mes compétences techniques, de développer mon autonomie et ma capacité à résoudre des problèmes informatiques, tout en améliorant mon sens du relationnel et de la communication avec les clients.",
      tasks: [
        "Assemblage et montage de PC",
        "Installation et configuration des postes informatiques",
        "Maintenance préventive et corrective des ordinateurs",
        "Diagnostic des pannes matérielles et logicielles",
        "Dépannage informatique des clients",
        "Administration des infrastructures réseau",
        "Assistance et support utilisateurs de niveaux 1 et 2",
        "Rédaction de documentation technique"
      ]
    },
    {
      label: "Stage 2",
      title: "Technicien systèmes et réseaux",
      company: "PHENIXPC GAMING",
      place: "Perpignan, Occitanie",
      period: "4 janvier 2027 - 13 février 2027",
      text: "Dans le cadre de ma deuxième année de BTS SIO option SISR, j’effectue une seconde période de stage afin d’approfondir mes compétences en administration des systèmes et réseaux, en maintenance informatique et en assistance technique. Cette expérience me permet de consolider les connaissances acquises lors de mon premier stage, de gagner en autonomie et de développer mes capacités d’analyse et de résolution des incidents informatiques. L’objectif de cette deuxième période est également de renforcer ma maîtrise des infrastructures informatiques, d’améliorer mes méthodes de travail et de me préparer aux exigences du monde professionnel.",
      tasks: [
        "Administration et maintenance des systèmes et réseaux",
        "Installation et configuration des postes informatiques",
        "Diagnostic et résolution des pannes matérielles et logicielles",
        "Assemblage et optimisation des ordinateurs",
        "Assistance technique et support utilisateurs de niveaux 1 et 2",
        "Sécurisation des équipements informatiques",
        "Installation et mise à jour des logiciels",
        "Configuration des équipements réseau",
        "Rédaction de documentation technique",
        "Conseil et accompagnement des clients"
      ]
    }
  ],

  /* category : "Réseaux" | "Systèmes" | "Cybersécurité" (modifiable, les filtres se créent tout seuls) */
  projects: [
    {
      title: "Interconnexion sécurisée de deux sites – Marseille et Paris",
      category: "Réseaux",
      image: "assets/projects/fb97b69e-38a7-4796-977d-88875124cd19.png",
      imageAlt: "Architecture réseau sécurisée entre Marseille et Paris",
      text: "Conception d’une infrastructure réseau permettant l’interconnexion sécurisée de deux sites distants via un VPN IPsec. Centralisation des services DHCP, DNS et Web, configuration des pare-feux pfSense et mise en place d’un relais DHCP dans un environnement virtualisé.",
      tags: ["VMware", "pfSense", "IPsec", "VPN", "DHCP", "DNS", "Linux", "DHCP Relay"]
    },
    {
      title: "Déploiement d'une infrastructure Active Directory",
      category: "Systèmes",
      image: "assets/projects/07057fa2-f329-4245-a8c4-30efae1556a0.png",
      imageAlt: "Administration des utilisateurs et des groupes Active Directory",
      text: "Conception d’une infrastructure Active Directory pour une entreprise de 50 salariés. Centralisation de l’authentification, gestion des utilisateurs et des groupes, application de stratégies GPO, configuration des partages réseau et des droits NTFS, déploiement d’un intranet et sécurisation des accès.",
      tags: ["Windows Server", "Active Directory", "AD DS", "DNS", "GPO", "NTFS", "IIS", "pfSense"]
    },
    {
      title: "Infrastructure haute disponibilité et supervision Linux",
      category: "Systèmes",
      image: "assets/projects/46ee9def-5a84-4840-a31e-92d307a51587.png",
      imageAlt: "Infrastructure Linux haute disponibilité et supervision des serveurs",
      text: "Conception d’une infrastructure Linux haute disponibilité pour garantir la continuité des services informatiques. Mise en place d’une répartition de charge avec HAProxy, supervision des serveurs, sécurisation des données avec un RAID 1 et automatisation des sauvegardes. Le projet comprend également des tests de résistance aux pannes.",
      tags: ["Linux", "HAProxy", "RAID 1", "OPNsense", "Bash", "vsftpd", "Virtualisation"]
    },
    {
      title: "Infrastructure et sécurité réseau multisite – Perpignan et Bordeaux",
      category: "Réseaux",
      image: "assets/projects/aec5f747-0b98-4cee-92f7-2691a394ac7d.png",
      imageAlt: "Architecture réseau sécurisée entre Perpignan et Bordeaux avec VPN et filtrage réseau",
      text: "Conception d’une infrastructure multisite sécurisée pour l’entreprise fictive TechServices. Déploiement des services Active Directory, DNS et DHCP, segmentation du réseau par VLAN, filtrage Web, inspection HTTPS, interconnexion VPN IPsec et accès distant sécurisé. Centralisation des journaux de sécurité avec Syslog afin d’assurer la traçabilité des événements réseau.",
      tags: ["Active Directory", "Windows Server", "VLAN", "DNS", "DHCP", "GPO", "IPsec", "OpenVPN", "Syslog", "HTTPS", "NAT", "DMZ"]
    },
    {
      title: "Déploiement et sécurisation d'un réseau Wi-Fi avec Cisco Packet Tracer",
      category: "Réseaux",
      image: "assets/projects/8a11f543-3169-4653-b3ab-6e156aad94fa.png",
      imageAlt: "Topologie réseau Wi-Fi Cisco avec segmentation VLAN et filtrage ACL",
      text: "Conception d’un réseau sans fil sous Cisco Packet Tracer intégrant un contrôleur Wi-Fi WLC, trois points d’accès et des commutateurs. Configuration des VLAN, du routage inter-VLAN et du service DHCP. Mise en place de listes de contrôle d’accès (ACL) pour sécuriser et contrôler les communications entre les différents réseaux.",
      tags: ["Cisco Packet Tracer", "Cisco IOS", "VLAN", "ACL", "DHCP", "WLC", "Wi-Fi", "Routage inter-VLAN"]
    },
    {
      title: "Conception et sécurisation d'une infrastructure Linux",
      category: "Cybersécurité",
      image: "assets/projects/0c8d8ee4-9f3c-431b-b53b-80f7809720bb.png",
      imageAlt: "Infrastructure Linux segmentée avec pare-feu, VPN, détection d'intrusions et sauvegardes",
      text: "Conception d’une infrastructure Linux sécurisée pour l’entreprise fictive SECURITIS. Segmentation du réseau en cinq zones, configuration d’un pare-feu nftables, sécurisation des accès SSH et déploiement d’un VPN WireGuard. Mise en place de mécanismes de détection d’intrusions, de surveillance de l’intégrité des fichiers, d’audit système et de sauvegardes automatisées. Évaluation de la sécurité dans un environnement pédagogique contrôlé avec Kali Linux.",
      tags: ["Debian", "VMware", "nftables", "SSH", "WireGuard", "Suricata", "Fail2ban", "AIDE", "auditd", "BorgBackup", "Bash", "Kali Linux", "Nginx", "MariaDB"]
    }
  ],

  /* "image" = fichier dans assets/certifications/ */
  certifications: [
    { title: "CCNA : Présentation des réseaux", issuer: "Cisco Networking Academy", date: "04/09/2026",
      image: "assets/certifications/7d94718e-e8e7-473b-b203-d32e71a4046a.png", alt: "Certificat Cisco CCNA – Introduction to Networks" },
    { title: "CCNA : Switching, Routing, and Wireless Essentials (SRWE)", issuer: "Cisco Networking Academy", date: "25/11/2026",
      image: "assets/certifications/be301373-45a0-48f8-ab6d-26bba87a9c50.png", alt: "Certificat Cisco CCNA – Routage, commutation et réseaux sans fil" },
    { title: "SecNumacadémie – Sécurité des systèmes d’information", issuer: "ANSSI", date: "25/09/2025",
      image: "assets/certifications/265a0fad-8247-4a52-ae64-efe0a6d7c82b.png", alt: "Attestation SecNumacadémie – 4 modules validés avec une moyenne de 81 %" },
    { title: "RGPD – Module 1 : Le RGPD et ses notions clés", issuer: "", date: "23/09/2025",
      image: "assets/certifications/92681c3e-a05f-474c-92ed-0d84ee35d3f7.png", alt: "Attestation CNIL – Module 1 validé à 93 %" },
    { title: "RGPD – Module 2 : Les principes de la protection des données", issuer: "", date: "23/09/2025",
      image: "assets/certifications/33d85114-68df-4652-ba59-906436f312fa.png", alt: "Attestation CNIL – Module 2 validé à 97 %" },
    { title: "RGPD – Module 3 : Les responsabilités des acteurs", issuer: "", date: "23/09/2025",
      image: "assets/certifications/7a091859-e41e-4596-b9af-7f12a92919e6.png", alt: "Attestation CNIL – Module 3 validé à 92 %" },
    { title: "RGPD – Module 4 : Le DPO et les outils de la conformité", issuer: "", date: "24/09/2025",
      image: "assets/certifications/b4046d1a-a28c-47e2-ab6d-9c46070ba79a.png", alt: "Attestation CNIL – Module 4 validé à 100 %" },
    { title: "RGPD – Module 5 : Les collectivités territoriales", issuer: "", date: "24/09/2025",
      image: "assets/certifications/a2290529-2f22-4449-b79c-09c54d5471f7.png", alt: "Attestation CNIL – Module 5 validé à 93 %" },
    { title: "RGPD – Module 6 : Travail et données personnelles", issuer: "", date: "24/09/2025",
      image: "assets/certifications/7f003774-9e23-41ac-990f-6c0fe594fe75.png", alt: "Attestation CNIL – Module 6 validé à 88 %" },
    { title: "Découvrez l’univers de la cybersécurité", issuer: "", date: "",
      image: "assets/certifications/f81b0688-0313-4080-873a-81bfc6379742.png", alt: "Formation OpenClassrooms en cybersécurité validée à 100 %" },
    { title: "Concevez votre réseau TCP/IP", issuer: "", date: "",
      image: "assets/certifications/8ad196fd-d990-45a1-934b-1be6c06f7538.png", alt: "Formation OpenClassrooms sur les réseaux TCP/IP validée à 100 %" },
    { title: "Apprenez les bases du langage Python", issuer: "", date: "",
      image: "assets/certifications/acd9cfcc-92cc-4b1d-9e87-c352a1fa685c.png", alt: "Formation OpenClassrooms Python validée à 100 %" },
    { title: "Créez votre site web avec HTML5 et CSS3", issuer: "", date: "",
      image: "assets/certifications/d0f7ac20-b9bc-4fec-9a0d-79a5108ae39b.png", alt: "Formation OpenClassrooms HTML5 et CSS3 validée à 100 %" }
  ],

  watch: {
    theme: "La cybersécurité dans la Gendarmerie nationale",
    items: [
      {
        date: "25/08/2025",
        title: "Dans les coulisses de la division technique de l’unité nationale cyber",
        source: "Gendinfo – Gendarmerie nationale",
        url: "https://www.gendarmerie.interieur.gouv.fr/gendinfo/terrain/immersion/2025/dans-les-coulisses-de-la-division-technique-de-l-unite-nationale-cyber",
        summary: "La division technique de l’Unité nationale cyber développe des outils informatiques destinés à faciliter les enquêtes judiciaires. Elle accompagne les enquêteurs dans l’exploitation des données numériques, les investigations informatiques et l’analyse des services de télécommunication."
      },
      {
        date: "13/01/2026",
        title: "Le cyber comme outil de lutte contre la criminalité organisée",
        source: "Gendinfo – Gendarmerie nationale",
        url: "https://www.gendarmerie.interieur.gouv.fr/gendinfo/dossiers/lutte-contre-la-criminalite-organisee/le-cyber-comme-outil-de-lutte-contre-la-criminalite-organisee",
        summary: "La Gendarmerie nationale renforce ses moyens de lutte contre la cybercriminalité grâce au plan Ambition cyber. Elle développe ses unités spécialisées et forme ses enquêteurs à l’investigation informatique, au traitement des preuves numériques et à la science des données afin de mieux anticiper les cybermenaces."
      },
      {
        date: "01/12/2025",
        title: "Milipol 2025 : le numérique au service des enquêtes judiciaires",
        source: "Gendinfo – Gendarmerie nationale",
        url: "https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2025/milipol-2025-le-numerique-au-service-des-enquetes-judiciaire",
        summary: "Lors du salon Milipol 2025, la Gendarmerie nationale présente l’importance des nouvelles technologies dans les enquêtes judiciaires. L’exploitation des preuves numériques et l’utilisation d’outils technologiques permettent aux enquêteurs d’identifier plus rapidement des indices et de lutter contre la criminalité."
      }
    ]
  },

  cv: { file: "assets/cv/cv_ferriz_alexia%202.pdf" }
};
