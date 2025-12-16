document.addEventListener("DOMContentLoaded", () => {
  const regaloBtn = document.getElementById("regaloBtn");
  const christmas = document.getElementById("christmas");
  const cerrarBtn = document.getElementById("cerrarBtn");

  const santa = document.getElementById("santa");

  const audioVillancico = document.getElementById("audioVillancico");
  const audioHoho = document.getElementById("audioHoho");
  const btnMusica = document.getElementById("btnMusica");

  const felicitacion = document.getElementById("felicitacion");
  const inputFelicitacion = document.getElementById("inputFelicitacion");
  const btnActualizarFelicitacion = document.getElementById("btnActualizarFelicitacion");

  function abrirChristmas(){
    christmas.classList.remove("oculto");
    christmas.setAttribute("aria-hidden", "false");

    audioVillancico.play().catch(() => {
    });
    btnMusica.textContent = "⏸️ Pausar música";
  }

  function cerrarChristmas(){
    christmas.classList.add("oculto");
    christmas.setAttribute("aria-hidden", "true");
    audioVillancico.pause();
    audioVillancico.currentTime = 0;
  }

  regaloBtn.addEventListener("click", abrirChristmas);
  cerrarBtn.addEventListener("click", cerrarChristmas);

  santa.addEventListener("click", () => {
    audioHoho.currentTime = 0;
    audioHoho.play().catch(() => {});
  });

  btnMusica.addEventListener("click", () => {
    if (audioVillancico.paused) {
      audioVillancico.play().catch(() => {});
      btnMusica.textContent = "⏸️ Pausar música";
    } else {
      audioVillancico.pause();
      btnMusica.textContent = "▶️ Reanudar música";
    }
  });

  btnActualizarFelicitacion.addEventListener("click", () => {
    const txt = inputFelicitacion.value.trim();
    if (txt) felicitacion.textContent = txt;
  });
});