# Télécharge toutes les images et le CV depuis l'ancien site (à lancer depuis ce dossier, quand le site tourne encore).
# Clic droit > Exécuter avec PowerShell, ou : powershell -ExecutionPolicy Bypass -File telecharger-images.ps1
$base = "http://10.0.232.99:4000/uploads/"
$files = @(
  @("assets/hero.jpg", "projects/928a7571-4404-45fb-88b1-ed2a01324ab6.jpg"),
  @("assets/cv/cv.pdf", "cv/cv.pdf"),
  @("assets/projects/fb97b69e-38a7-4796-977d-88875124cd19.png", "projects/fb97b69e-38a7-4796-977d-88875124cd19.png"),
  @("assets/projects/07057fa2-f329-4245-a8c4-30efae1556a0.png", "projects/07057fa2-f329-4245-a8c4-30efae1556a0.png"),
  @("assets/projects/46ee9def-5a84-4840-a31e-92d307a51587.png", "projects/46ee9def-5a84-4840-a31e-92d307a51587.png"),
  @("assets/projects/aec5f747-0b98-4cee-92f7-2691a394ac7d.png", "projects/aec5f747-0b98-4cee-92f7-2691a394ac7d.png"),
  @("assets/projects/8a11f543-3169-4653-b3ab-6e156aad94fa.png", "projects/8a11f543-3169-4653-b3ab-6e156aad94fa.png"),
  @("assets/projects/0c8d8ee4-9f3c-431b-b53b-80f7809720bb.png", "projects/0c8d8ee4-9f3c-431b-b53b-80f7809720bb.png"),
  @("assets/certifications/7d94718e-e8e7-473b-b203-d32e71a4046a.png", "certifications/7d94718e-e8e7-473b-b203-d32e71a4046a.png"),
  @("assets/certifications/be301373-45a0-48f8-ab6d-26bba87a9c50.png", "certifications/be301373-45a0-48f8-ab6d-26bba87a9c50.png"),
  @("assets/certifications/265a0fad-8247-4a52-ae64-efe0a6d7c82b.png", "certifications/265a0fad-8247-4a52-ae64-efe0a6d7c82b.png"),
  @("assets/certifications/92681c3e-a05f-474c-92ed-0d84ee35d3f7.png", "certifications/92681c3e-a05f-474c-92ed-0d84ee35d3f7.png"),
  @("assets/certifications/33d85114-68df-4652-ba59-906436f312fa.png", "certifications/33d85114-68df-4652-ba59-906436f312fa.png"),
  @("assets/certifications/7a091859-e41e-4596-b9af-7f12a92919e6.png", "certifications/7a091859-e41e-4596-b9af-7f12a92919e6.png"),
  @("assets/certifications/b4046d1a-a28c-47e2-ab6d-9c46070ba79a.png", "certifications/b4046d1a-a28c-47e2-ab6d-9c46070ba79a.png"),
  @("assets/certifications/a2290529-2f22-4449-b79c-09c54d5471f7.png", "certifications/a2290529-2f22-4449-b79c-09c54d5471f7.png"),
  @("assets/certifications/7f003774-9e23-41ac-990f-6c0fe594fe75.png", "certifications/7f003774-9e23-41ac-990f-6c0fe594fe75.png"),
  @("assets/certifications/f81b0688-0313-4080-873a-81bfc6379742.png", "certifications/f81b0688-0313-4080-873a-81bfc6379742.png"),
  @("assets/certifications/8ad196fd-d990-45a1-934b-1be6c06f7538.png", "certifications/8ad196fd-d990-45a1-934b-1be6c06f7538.png"),
  @("assets/certifications/acd9cfcc-92cc-4b1d-9e87-c352a1fa685c.png", "certifications/acd9cfcc-92cc-4b1d-9e87-c352a1fa685c.png"),
  @("assets/certifications/d0f7ac20-b9bc-4fec-9a0d-79a5108ae39b.png", "certifications/d0f7ac20-b9bc-4fec-9a0d-79a5108ae39b.png"),
)
foreach ($f in $files) {
  New-Item -ItemType Directory -Force -Path (Split-Path $f[0]) | Out-Null
  try { Invoke-WebRequest -Uri ($base + $f[1]) -OutFile $f[0]; Write-Host "OK  $($f[0])" } catch { Write-Host "ERREUR $($f[0])" -ForegroundColor Red }
}
