// ====================== CLASES POO ======================

class Pregunta {
  constructor(texto, opciones, respuestaCorrecta, explicacion) {
    this.texto = texto;
    this.opciones = opciones;
    this.respuestaCorrecta = respuestaCorrecta;
    this.explicacion = explicacion;
  }

  esRespuestaCorrecta(indice) {
    return indice === this.respuestaCorrecta;
  }
}

class Jugador {
  constructor(nombre) {
    this.nombre = nombre;
    this.puntuacion = 0;
    this.respuestasCorrectas = 0;
  }

  sumarPuntos(puntos) {
    this.puntuacion += puntos;
  }

  incrementarCorrectas() {
    this.respuestasCorrectas++;
  }
}

class TriviaGame {
  constructor() {
    this.jugador = null;
    this.preguntas = [];
    this.preguntaActual = 0;
    this.puntosPorRespuesta = 100;
    this.tiempoRestante = 10;
    this.timerInterval = null;
  }

  inicializarPreguntas() {
    this.preguntas = [
      new Pregunta("¿Qué es la encapsulación en POO?", 
        ["Ocultar los detalles internos de una clase", "Heredar de múltiples clases", "Crear múltiples objetos", "Definir métodos estáticos"], 
        0, "La encapsulación protege los datos internos."),
      
      new Pregunta("¿Cuál es el propósito principal de la herencia?", 
        ["Reutilizar código y establecer relación 'es un'", "Ocultar datos", "Crear interfaces", "Mejorar el rendimiento"], 
        0, "La herencia permite reutilizar código."),
      
      new Pregunta("¿Qué significa polimorfismo?", 
        ["Un objeto puede tomar muchas formas", "Un método puede tener varios parámetros", "Una clase puede tener muchos constructores", "Todas las anteriores"], 
        0, "El polimorfismo permite diferentes comportamientos."),
      
      new Pregunta("En JavaScript, ¿cómo se declara una clase?", 
        ["class MiClase {}", "function MiClase()", "new Clase()", "MiClase = {}"], 
        0, "Se usa la palabra reservada 'class'."),
      
      new Pregunta("¿Qué es un constructor?", 
        ["Un método especial que se ejecuta al crear un objeto", "Un método para destruir objetos", "Una variable global", "Un tipo de herencia"], 
        0, "El constructor inicializa el objeto."),
      
      new Pregunta("¿Qué relación representa la composición?", 
        ["'Tiene un' (más fuerte que agregación)", "'Es un'", "'Depende de'", "'Usa un'"], 
        0, "La composición es una relación fuerte."),
      
      new Pregunta("¿Cuál NO es un pilar de la POO?", 
        ["Encapsulación", "Herencia", "Polimorfismo", "Compilación"], 
        3, "Los cuatro pilares son: Encapsulación, Herencia, Polimorfismo y Abstracción."),
      
      new Pregunta("¿Qué es la abstracción?", 
        ["Ocultar complejidad y mostrar solo lo esencial", "Crear muchas clases", "Hacer código más rápido", "Definir variables"], 
        0, "La abstracción muestra solo lo esencial.")
    ];
  }

  iniciar(nombre) {
    this.jugador = new Jugador(nombre);
    this.preguntaActual = 0;
    this.inicializarPreguntas();
    this.mostrarPregunta();
  }

  iniciarTemporizador() {
    this.tiempoRestante = 10;
    this.actualizarBarraTiempo();

    if (this.timerInterval) clearInterval(this.timerInterval);

    this.timerInterval = setInterval(() => {
      this.tiempoRestante--;
      this.actualizarBarraTiempo();

      const timerBar = document.getElementById('timer-bar');

      if (this.tiempoRestante <= 3) {
        timerBar.style.backgroundColor = '#ef4444';
        timerBar.style.animation = 'pulse 0.6s infinite';
      } else if (this.tiempoRestante <= 6) {
        timerBar.style.backgroundColor = '#f59e0b';
        timerBar.style.animation = 'none';
      } else {
        timerBar.style.backgroundColor = '#22c55e';
        timerBar.style.animation = 'none';
      }

      if (this.tiempoRestante <= 0) {
        this.tiempoAgotado();
      }
    }, 1000);
  }

  actualizarBarraTiempo() {
    const porcentaje = (this.tiempoRestante / 10) * 100;
    const timerBar = document.getElementById('timer-bar');
    if (timerBar) timerBar.style.width = porcentaje + '%';
  }

  tiempoAgotado() {
    clearInterval(this.timerInterval);
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.style.pointerEvents = 'none');

    const pregunta = this.preguntas[this.preguntaActual];
    options[pregunta.respuestaCorrecta].classList.add('correct');

    document.getElementById('feedback').innerHTML = 
      `<span style="color:#f87171">¡Tiempo agotado!</span>`;

    setTimeout(() => this.siguientePregunta(), 1600);
  }

  detenerTemporizador() {
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  mostrarPregunta() {
    this.detenerTemporizador();

    const pregunta = this.preguntas[this.preguntaActual];
    document.getElementById('question-text').textContent = pregunta.texto;
    document.getElementById('question-number').textContent = this.preguntaActual + 1;

    const container = document.getElementById('options-container');
    container.innerHTML = '';

    pregunta.opciones.forEach((opcion, index) => {
      const div = document.createElement('div');
      div.className = 'option';
      div.textContent = opcion;
      div.onclick = () => this.seleccionarRespuesta(index);
      container.appendChild(div);
    });

    document.getElementById('feedback').innerHTML = '';
    this.iniciarTemporizador();
  }

  seleccionarRespuesta(indice) {
    this.detenerTemporizador();

    const pregunta = this.preguntas[this.preguntaActual];
    const options = document.querySelectorAll('.option');

    options.forEach(opt => opt.style.pointerEvents = 'none');

    let puntos = 0;

    if (pregunta.esRespuestaCorrecta(indice)) {
      puntos = Math.floor(this.puntosPorRespuesta * (this.tiempoRestante / 10)) || 20;
      this.jugador.sumarPuntos(puntos);
      this.jugador.incrementarCorrectas();
      options[indice].classList.add('correct');
      document.getElementById('feedback').innerHTML = 
        `<span style="color:#4ade80">¡Correcto! +${puntos} puntos</span>`;
    } else {
      options[indice].classList.add('incorrect');
      options[pregunta.respuestaCorrecta].classList.add('correct');
      document.getElementById('feedback').innerHTML = 
        `<span style="color:#f87171">Incorrecto</span>`;
    }

    document.getElementById('score').textContent = this.jugador.puntuacion;

    setTimeout(() => this.siguientePregunta(), 1600);
  }

  siguientePregunta() {
    this.preguntaActual++;
    if (this.preguntaActual < this.preguntas.length) {
      this.mostrarPregunta();
    } else {
      this.finalizarJuego();
    }
  }

  finalizarJuego() {
    this.detenerTemporizador();
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('end-screen').classList.add('active');
    document.getElementById('final-score').textContent = this.jugador.puntuacion;
  }
}

// ====================== FUNCIONES GLOBALES ======================
let trivia;

function startGame() {
  const nombre = document.getElementById('name-input').value.trim() || "Estudiante POO";
  
  document.getElementById('start-screen').classList.remove('active');
  document.getElementById('game-screen').style.display = 'block';
  
  trivia = new TriviaGame();
  trivia.iniciar(nombre);
  
  document.getElementById('player-name').textContent = nombre;
}

function restartGame() {
  document.getElementById('end-screen').classList.remove('active');
  document.getElementById('start-screen').classList.add('active');
  document.getElementById('game-screen').style.display = 'none';
}

// Inicializar
window.onload = () => {
  trivia = new TriviaGame();
};