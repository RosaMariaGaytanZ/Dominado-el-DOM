const slider = document.getElementById('length-slider');
const lengthValue = document.getElementById('length-value');
const passwordDisplay = document.getElementById('password-display');
const btnGenerar = document.getElementById('btnGenerar');

slider.addEventListener('input', () => {
    lengthValue.textContent = slider.value;
});

function generatePassword() {
    const length = slider.value;
    const charset = {
        upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        lower: "abcdefghijklmnopqrstuvwxyz",
        numbers: "0123456789",
        symbols: "!@#$%^&*()_+"
    };

    let availableChars = "";
    if (document.getElementById('uppercase').checked) availableChars += charset.upper;
    if (document.getElementById('lowercase').checked) availableChars += charset.lower;
    if (document.getElementById('numbers').checked) availableChars += charset.numbers;
    if (document.getElementById('symbols').checked) availableChars += charset.symbols;

    if (availableChars === "") return;

    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        generatedPassword += availableChars[randomIndex];
    }
    
    passwordDisplay.textContent = generatedPassword;
}
document.getElementById('copy-btn').addEventListener('click', () => {
  const texto  = document.getElementById('password-display').textContent;
  if (texto === "" || texto === "...") {
    alert('¡Primero genera una contraseña!');
    return;
  }

  navigator.clipboard.writeText(texto)
    .then(() => alert('Contraseña copiada: ' + texto))
    .catch(err => console.error('Error al copiar', err));
});

btnGenerar.addEventListener('click', generatePassword);