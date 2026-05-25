// Programar un contador de caracteres para un textarea

const texto = document.querySelector("textarea");

texto.addEventListener(`input`, () => {
  console.log(texto.value.length);
});
