/* =========================================
   Khoubayb's Eyes : scripts communs
   ========================================= */

// Affiche la durée réelle de chaque vidéo (mm:ss)
function formatDuree(secondes) {
  const min = Math.floor(secondes / 60);
  const sec = String(Math.floor(secondes % 60)).padStart(2, "0");
  return min + ":" + sec;
}

// Gère chaque vignette vidéo
document.querySelectorAll(".thumb video").forEach(video => {
  const etiquette = video.parentElement.querySelector(".dur");
  const afficherDuree = () => {
    etiquette.textContent = formatDuree(video.duration);
  };

  // Les métadonnées peuvent déjà être chargées quand le script démarre
  if (video.readyState >= 1) {
    afficherDuree();
  } else {
    video.addEventListener("loadedmetadata", afficherDuree);
  }

  // Masque la durée pendant la lecture, la réaffiche en pause
  video.addEventListener("play", () => etiquette.hidden = true);
  video.addEventListener("pause", () => etiquette.hidden = false);
});

// Formulaire de contact : message de confirmation puis vidage des champs
const formulaire = document.getElementById("formContact");

if (formulaire) {
  formulaire.addEventListener("submit", event => {
    event.preventDefault(); // empêche le rechargement de la page

    const message = document.getElementById("message");
    message.textContent = "Merci ! Je vous réponds sous 48 h.";
    message.style.color = "var(--accent)";

    formulaire.reset(); // vide tous les champs
  });
}
