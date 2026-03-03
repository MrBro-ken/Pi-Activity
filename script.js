// ==========================================
// VARIABLES GLOBALES
// ==========================================
let piVisible = false;
let radioCircActual = 0;
let radioAreaActual = 0;

// ==========================================
// PESTAÑAS
// ==========================================
function openTab(evt, tabName){
    const tabContents = document.querySelectorAll(".tab-content");
    tabContents.forEach(tc => tc.style.display="none");

    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach(btn => btn.classList.remove("active"));

    document.getElementById(tabName).style.display="block";
    evt.currentTarget.classList.add("active");
}

// ==========================================
// DECIMALES DE PI
// ==========================================
function togglePi(btn) {
    const text = btn.querySelector(".btn-text");
    const loader = btn.querySelector(".loader");
    const container = document.getElementById("pi-container");
    const contador = document.getElementById("contador");

    if (!piVisible) {
        text.style.display = "none";
        loader.style.display = "inline-block";

        fetch('pi100k.txt')
        .then(response => response.text())
        .then(data => {
            container.innerText = data;
            contador.innerText = "Cantidad de dígitos cargados: " + data.length;
            loader.style.display = "none";
            text.style.display = "inline-block";
            text.innerText = "Ocultar Decimales";
            piVisible = true;
        })
        .catch(error => {
            container.innerText = "Error cargando los decimales.";
            loader.style.display = "none";
            text.style.display = "inline-block";
        });

    } else {
        container.innerText = "";
        contador.innerText = "";
        text.innerText = "Cargar 100,000 Decimales";
        piVisible = false;
    }
}

// ==========================================
// EJERCICIOS CIRCUNFERENCIA
// ==========================================
function generarCirc(){
    radioCircActual = (Math.random()*20 + 1).toFixed(2); // Radio entre 1 y 21
    document.getElementById("preguntaCirc").innerText = 
        `Calcula la circunferencia de un círculo con radio ${radioCircActual}`;
    document.getElementById("respuestaCirc").value = "";
    document.getElementById("feedbackCirc").innerText = "";
}

function verificarCirc(){
    const respuesta = parseFloat(document.getElementById("respuestaCirc").value);
    const radio = parseFloat(radioCircActual);
    const correcta = 2 * Math.PI * radio;

    if(!respuesta) return alert("Ingresa tu respuesta");

    let feedback = "";
    if(Math.abs(respuesta - correcta) < 0.01){
        feedback = "✅ Correcto!";
    } else {
        feedback = `❌ Incorrecto.\n` +
            `Radio dado: ${radio}\n` +
            `Paso 1: Multiplica el radio por 2 → 2 × ${radio} = ${(2*radio).toFixed(2)}\n` +
            `Paso 2: Multiplica por π → ${(2*radio).toFixed(2)} × π ≈ ${correcta.toFixed(2)}\n` +
            `Resultado: Circunferencia ≈ ${correcta.toFixed(2)}`;
    }

    document.getElementById("feedbackCirc").innerText = feedback;
}

// ==========================================
// EJERCICIOS ÁREA
// ==========================================
function generarArea(){
    radioAreaActual = (Math.random()*20 + 1).toFixed(2); // Radio entre 1 y 21
    document.getElementById("preguntaArea").innerText = 
        `Calcula el área de un círculo con radio ${radioAreaActual}`;
    document.getElementById("respuestaArea").value = "";
    document.getElementById("feedbackArea").innerText = "";
}

function verificarArea(){
    const respuesta = parseFloat(document.getElementById("respuestaArea").value);
    const radio = parseFloat(radioAreaActual);
    const correcta = Math.PI * radio * radio;

    if(!respuesta) return alert("Ingresa tu respuesta");

    let feedback = "";
    if(Math.abs(respuesta - correcta) < 0.01){
        feedback = "✅ Correcto!";
    } else {
        feedback = `❌ Incorrecto.\n` +
            `Radio dado: ${radio}\n` +
            `Paso 1: Eleva el radio al cuadrado → ${radio}² = ${(radio*radio).toFixed(2)}\n` +
            `Paso 2: Multiplica por π → ${(radio*radio).toFixed(2)} × π ≈ ${correcta.toFixed(2)}\n` +
            `Resultado: Área ≈ ${correcta.toFixed(2)}`;
    }

    document.getElementById("feedbackArea").innerText = feedback;
}

// ==========================================
// INICIALIZAR PRIMER EJERCICIO AL CARGAR
// ==========================================
window.onload = function(){
    generarCirc();
    generarArea();
};
function calcularPi(){
    const valor = parseFloat(document.getElementById("calcInput").value);
    const tipo = document.getElementById("calcType").value;
    const resultadoElem = document.getElementById("calcResult");

    if(!valor) return alert("Ingresa un número");

    let resultado = 0;

    if(tipo === "circ"){
        resultado = 2 * Math.PI * valor;
        resultadoElem.innerText = `Circunferencia ≈ ${resultado.toFixed(4)}`;
    } else if(tipo === "area"){
        resultado = Math.PI * valor * valor;
        resultadoElem.innerText = `Área ≈ ${resultado.toFixed(4)}`;
    }
}