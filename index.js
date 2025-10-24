const form = document.querySelector('#formulario');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // impede o envio do formulário

  const inputPeso = e.target.querySelector('#peso');
  const inputAltura = e.target.querySelector('#altura');

  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);

  if (!peso || !altura) {
    setResultado('Preencha os dois campos corretamente!', false);
    return;
  }

  const imc = getIMC(peso, altura);
  const nivelIMC = getNivelIMC(imc);

  const msg = `Seu IMC é ${imc} (${nivelIMC}).`;
  setResultado(msg, true);
});

function getNivelIMC(imc) {
  const niveis = [
    'Abaixo do peso',
    'Peso normal',
    'Sobrepeso',
    'Obesidade grau 1',
    'Obesidade grau 2',
    'Obesidade grau 3',
  ];

  if (imc >= 39.9) return niveis[5];
  if (imc >= 34.9) return niveis[4];
  if (imc >= 29.9) return niveis[3];
  if (imc >= 24.9) return niveis[2];
  if (imc >= 18.5) return niveis[1];
  return niveis[0];
}

function getIMC(peso, altura) {
  const imc = peso / (altura * altura);
  return imc.toFixed(2);
}

function criaP() {
  const p = document.createElement('p');
  return p;
}

function setResultado(msg, isValid) {
  const resultado = document.querySelector('#resultado');
  resultado.innerHTML = '';

  const p = criaP();
  p.innerHTML = msg;

  if (isValid) {
    p.classList.add('resultado-ok');
  } else {
    p.classList.add('resultado-erro');
  }

  resultado.appendChild(p);
}
