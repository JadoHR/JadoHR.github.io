JEAN DE DIEU HABUMUREMYI — PORTFOLIO
====================================

Open:   double-click index.html (works offline; fonts load when online)

Folders
  index.html                 the page
  assets/data.js             ALL the text: experience, projects, certificates, gallery albums
  assets/style.css           design
  assets/scene.js            3D rice-tray / AOI scanner animation
  assets/app.js              interactions (skill sphere, filters, lightbox, tilt)
  assets/img/jean.jpg        profile photo
  assets/certs/files/        original certificate files (opened by "Open original")
  assets/certs/thumbs/       preview images of each certificate
  assets/Jean_De_Dieu_Habumuremyi_CV.pdf   the "Download CV" button
  gallery/<album>/           put photos here

Add gallery photos
  1. Copy photos into the album folder, e.g. gallery/icimece-2026/
       dayeh-lab, icimece-2026, idea-champion, siman-lab
  2. In assets/data.js, list them in that album's photos:
       photos: ["talk.jpg", "group.jpg"]
  The first photo shows large; all photos open in the viewer.

Live site
  https://jadohr.github.io   (repo: github.com/JadoHR/JadoHR.github.io)
  To publish changes, in this folder run:
      git add -A
      git commit -m "Update portfolio"
      git push
  The site updates about 1 minute later.
  If you change style.css / data.js / scene.js / app.js, raise the ?v=3
  number in index.html (e.g. ?v=4) so visitors' browsers load the new files.
