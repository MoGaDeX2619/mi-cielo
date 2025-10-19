$(document).ready(function() {
  // CLAVE: Llamar a la función para crear corazones flotantes inmediatamente
  createHearts();

  $('.valentines-day').click(function() {
    // Mostrar el modal de autenticación
    showAuthModal();
  });
});

// **********************************************
// ** CONSTANTES DE CONFIGURACIÓN **
// **********************************************
const PASSWORD = '232615'; // 🤫 Cambia esta contraseña
const HINT_TEXTS = [
    "Eese dia te veias hermosa🩷",
    "Fue el mejor dia🩵",
    "Pensastes que era un niño malo ❤️‍🩹🥺"
];
// **********************************************

function showAuthModal() {
  // Crear el modal si no existe
  if ($('#authModal').length === 0) {
    $('body').append(`
      <div id="authModal" style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5); /* Sutilmente más transparente */
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
      ">
        <div style="
          background: white;
          padding: 2rem;
          border-radius: 10px;
          text-align: center;
          max-width: 400px;
          width: 90%;
        ">
          <h2>Ingrese la contraseña</h2>
          <p id="authMessage">Para ver la carta especial</p>
          <div id="errorMsg" style="color: red; min-height: 24px; margin: 10px 0;"></div>
          <div style="margin: 1.5rem 0;">
            <input type="password" id="passwordInput" placeholder="Contraseña" style="
              width: 100%;
              padding: 10px;
              margin: 10px 0;
              border: 1px solid #ddd;
              border-radius: 5px;
              font-size: 16px;
            ">
          </div>
          <button id="submitBtn" style="
            background-color: #ff6b6b;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin-right: 10px;
          ">Entrar</button>
          
          <button id="hintBtn" style="
            background-color: #007bff;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
          ">Pista</button>

          <p id="attempts">Intentos restantes: 3</p>
          <div id="timer" style="color: #666; margin-top: 15px;"></div>
        </div>
      </div>
    `);
    
    // Configurar eventos
    let attempts = 3;
    let isBlocked = false;
    let timer;
    
    // CAMBIO CLAVE 1: Ahora son 10 segundos
    let timeLeft = 10; // 10 segundos
    
    $('#submitBtn').click(validatePassword);
    $('#passwordInput').keypress(function(e) {
      if (e.key === 'Enter') validatePassword();
    });
    
    // EVENTO PARA EL BOTÓN DE PISTA
    $('#hintBtn').click(showHintModal); 
    
    function validatePassword() {
      if (isBlocked) return;
      
      const passwordInput = $('#passwordInput');
      const errorMsg = $('#errorMsg');
      
      if (passwordInput.val() === PASSWORD) {
        // Contraseña correcta, mostrar la carta
        $('#authModal').remove();
        showCard();
      } else {
        // Contraseña incorrecta
        attempts--;
        $('#attempts').text(`Intentos restantes: ${attempts}`);
        
        if (attempts <= 0) {
          // Bloquear después de 3 intentos
          isBlocked = true;
          startTimer();
          // CAMBIO CLAVE 2: Ajuste el mensaje de error para decir 'segundos'
          errorMsg.text(`Demasiados intentos. Intente de nuevo en ${timeLeft} segundos.`);
          $('#submitBtn').prop('disabled', true);
          $('#passwordInput').prop('disabled', true);
        } else {
          errorMsg.text('Contraseña incorrecta. Intente de nuevo.');
        }
        
        passwordInput.val('');
      }
    }
    
    function startTimer() {
      const timerElement = $('#timer');
      
      function updateTimer() {
        // CAMBIO CLAVE 3: Simplificamos para que solo muestre segundos
        timerElement.text(`Tiempo restante: ${timeLeft} segundos`);
        
        if (timeLeft <= 0) {
          clearInterval(timer);
          isBlocked = false;
          attempts = 3;
          $('#attempts').text(`Intentos restantes: ${attempts}`);
          $('#submitBtn').prop('disabled', false);
          $('#passwordInput').prop('disabled', false);
          errorMsg.text('');
          timerElement.text('');
          $('#passwordInput').focus();
          
          // Reiniciar el tiempo por si falla de nuevo
          timeLeft = 10; 
        } else {
          timeLeft--;
        }
      }
      
      updateTimer();
      timer = setInterval(updateTimer, 1000);
    }
  }
}

// NUEVA FUNCIÓN PARA MOSTRAR LA VENTANA DE PISTA
function showHintModal() {
  if ($('#hintModal').length === 0) {
    let hintContent = HINT_TEXTS.map(text => `<p style="margin: 0.5rem 0; font-size: 1.2em;">${text}</p>`).join('');

    $('body').append(`
      <div id="hintModal" style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5); /* Valor de transparencia */
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
      ">
        <div style="
          background: white;
          padding: 2rem;
          border-radius: 15px;
          text-align: center;
          max-width: 600px;
          width: 90%;
          box-shadow: 0 0 20px rgba(0,0,0,0.5);
        ">
          <h2 style="color: #ff6b6b; margin-bottom: 1.5rem;">✨ Pistas para la Contraseña ✨</h2>
          
          <div style="text-align: left; padding: 0 1rem;">
            ${hintContent}
          </div>
          
          <button id="closeHintBtn" style="
            background-color:rgb(255, 107, 107);
            color: white;
            border: none;
            padding: 10px 30px;
            margin-top: 2rem;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
          ">Cerrar</button>
        </div>
      </div>
    `);

    $('#closeHintBtn').click(function() {
      $('#hintModal').remove();
    });
  }
}

function showCard() {
  // 1. Animación de desvanecimiento de los elementos del sobre
  $('.envelope').css({'animation':'fall 3s linear 1', '-webkit-animation':'fall 3s linear 1'});
  $('.envelope').fadeOut(800, function() {
    
    // Ocultar elementos dentro de .valentines-day
    $('.valentines-day .heart, .valentines-day .text, .valentines-day .front').hide();
    
    // 2. Hacer visible la carta y preparar para la animación 3D
    $('#card').css({
      'visibility':'visible', 
      'opacity': 1, 
      'transform': 'none' 
    }); 
    
    // 3. Aplicamos la clase de animación 3D al lado uno (tapa)
    $('#card .side.one').addClass('abrir-tapa');
    
    // 4. Aseguramos que el lado dos no tenga estilos de JS que interfieran.
    $('#card .side.two').css({
        'position': 'relative',
        'left': '0' 
    });
    
  });
}

// Función para crear corazones flotantes
function createHearts() {
  // CLAVE: Obtenemos el contenedor que ya está en index.html
  const container = document.getElementById('hearts-container');

  if (!container) return; 
  
  const heartCount = 100; // Número de corazones

  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'heart'; 
      
      // Posición horizontal aleatoria
      const left = Math.random() * 100;
      // Tamaño aleatorio
      const size = 15 + Math.random() * 20;
      // Duración de la animación aleatoria
      const duration = 10 + Math.random() * 20;
      // Retraso aleatorio
      const delay = Math.random() * 5;
      
      heart.style.left = `${left}%`;
      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;
      heart.style.animationDuration = `${duration}s`;
      heart.style.animationDelay = `${delay}s`;
      
      container.appendChild(heart);
    }, i * 300); // Espaciado entre corazones
  }
}