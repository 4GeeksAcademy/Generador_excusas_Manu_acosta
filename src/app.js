import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


window.onload = function() {
  // Obtener el elemento HTML 
  let excuseElement = document.getElementById('excuse');

  // Llamar a la función y asignar el resultado
  excuseElement.innerHTML = generateExcuse();
};


// 1. Arreglos
let who = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
let action = ['se comió', 'orinó en', 'aplastó', 'rompió'];
let what = ['mi tarea', 'mi teléfono', 'el coche'];
let when = ['antes de la clase.', 'cuando estaba durmiendo.', 'mientras hacía ejercicio.', 'durante mi almuerzo.', 'mientras rezaba.'];

// 2. Función para generar la excusa
function generateExcuse() {
  let whoIndex = Math.floor(Math.random() * who.length);
  let actionIndex = Math.floor(Math.random() * action.length);
  let whatIndex = Math.floor(Math.random() * what.length);
  let whenIndex = Math.floor(Math.random() * when.length);

  // 3. Concatenar los elementos
  let excuse = 
    who[whoIndex] + ' ' + 
    action[actionIndex] + ' ' + 
    what[whatIndex] + ' ' + 
    when[whenIndex];

  return excuse;
}