/**************************************************
 * SELECCIÓN DE LOS ELEMENTOS CANVAS DEL HTML
 **************************************************/

// Se obtiene el canvas donde se dibuja el círculo centrado (OOP)
const canvasOOP = document.getElementById("canvasOOP");

// Se obtiene el canvas donde se dibuja el círculo aleatorio
const canvasRandom = document.getElementById("canvasRandom");

// Se obtiene el canvas donde se dibujan múltiples círculos
const canvasMultiple = document.getElementById("canvasMultiple");


/**************************************************
 * OBTENCIÓN DEL CONTEXTO 2D DE CADA CANVAS
 **************************************************/

// Contexto 2D del canvas OOP
const ctx = canvasOOP.getContext("2d");

// Contexto 2D del canvas aleatorio
const ctxRandom = canvasRandom.getContext("2d");

// Contexto 2D del canvas múltiple
const ctxMultiple = canvasMultiple.getContext("2d");


/**************************************************
 * CONFIGURACIÓN DEL TAMAÑO DE LOS CANVAS
 **************************************************/

// Se define el tamaño del área de dibujo del canvas OOP
canvasOOP.height = "200";
canvasOOP.width = "300";

// Se define el tamaño del canvas aleatorio
canvasRandom.height = "200";
canvasRandom.width = "300";

// Se define el tamaño del canvas múltiple
canvasMultiple.height = "200";
canvasMultiple.width = "300";


/**************************************************
 * ESTILO DE FONDO DE LOS CANVAS (CSS)
 **************************************************/

// Color de fondo del canvas OOP
canvasOOP.style.background = "#ff8";

// Color de fondo del canvas aleatorio
canvasRandom.style.background = "#e6f7f6";

// Color de fondo del canvas múltiple
canvasMultiple.style.background = "#fcfb97";


/**************************************************
 * FUNCIÓN AUXILIAR: RANDOM EN RANGO (CAMBIO PERTINENTE)
 **************************************************/

// Genera un número aleatorio entre min y max (incluye min, excluye max)
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}


/**************************************************
 * DEFINICIÓN DE LA CLASE CIRCLE (OOP)
 **************************************************/

class Circle {

  // Constructor: inicializa las propiedades del objeto
  constructor(x, y, radius, color, text, backcolor, ancho_linea) {
    this.posX = x;           // Posición X del círculo
    this.posY = y;           // Posición Y del círculo
    this.radius = radius;    // Radio del círculo
    this.color = color;      // Color del borde
    this.text = text;        // Texto dentro del círculo
    this.backcolor = backcolor; // Color de relleno
    this.ancho_linea = ancho_linea;
  }

  // Método que dibuja el círculo en el canvas
  draw(context) {

    // Inicia un nuevo trazo
    context.beginPath();

    // Dibuja el círculo completo (360 grados)
    context.arc(
      this.posX,
      this.posY,
      this.radius,
      0,
      Math.PI * 2,
      false
    );

    // Relleno del círculo
    context.fillStyle = this.backcolor;
    context.fill();

    // Borde del círculo
    context.lineWidth = this.ancho_linea; // CAMBIO: usar el ancho definido en el objeto
    context.strokeStyle = this.color;
    context.stroke();

    // Configuración del texto centrado
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 20px cursive";
    context.fillStyle = "white";

    // Dibuja el texto en el centro del círculo
    context.fillText(this.text, this.posX, this.posY);

    // Cierra el trazo actual
    context.closePath();
  }
}


/**************************************************
 * VALORES ALEATORIOS PARA EL CANVAS RANDOM
 **************************************************/

// CAMBIO PERTINENTE:
// 1) Primero definimos el radio
// 2) Luego calculamos X/Y asegurando que el círculo no se salga del canvas

// Radio aleatorio entre 30 y 80 (80 para asegurar que quepa bien en 300x200)
let randomRadius = Math.floor(randomBetween(30, 80));

// Posición X aleatoria (evita que el círculo se salga por izquierda/derecha)
let randomX = randomBetween(randomRadius, canvasRandom.width - randomRadius);

// Posición Y aleatoria (evita que el círculo se salga por arriba/abajo)
let randomY = randomBetween(randomRadius, canvasRandom.height - randomRadius);


/**************************************************
 * CÍRCULO CENTRADO (CANVAS OOP)
 **************************************************/

// Se crea un círculo centrado usando POO
let miCirculo = new Circle(
  canvasOOP.width / 2,      // Centro en X
  canvasOOP.height / 2,     // Centro en Y
  50,                       // Radio
  "red",                    // Color del borde
  "Rodrigo",                // Texto
  "rgb(66, 135, 245)",
  10                        // Ancho del borde (NO es color de relleno)
);

// Se dibuja el círculo en el canvas OOP
miCirculo.draw(ctx);


/**************************************************
 * CÍRCULO ALEATORIO (CANVAS RANDOM)
 **************************************************/

// DESCOMENTADO PARA QUE SÍ APAREZCA
// Se crea un círculo con posición y tamaño aleatorio
let miCirculoRandom = new Circle(
  randomX,
  randomY,
  randomRadius,
  "Purple",
  "Noeggerath",
  "rgb(83, 186, 52)",
  6
);

// Se dibuja el círculo aleatorio
miCirculoRandom.draw(ctxRandom);


 

/**************************************************
 * MÚLTIPLES CÍRCULOS (CANVAS MULTIPLE)
 **************************************************/


 // Arreglo para almacenar los círculos creados
 let arrayCircle = [];

 // Ciclo para crear 5 círculos
 for (let i = 0; i < 5; i++) {

   // CAMBIO PERTINENTE:
   // Primero radio, luego x/y con límites para que no se salga
   let randomRadius = Math.floor(randomBetween(20, 30));

   // Posiciones aleatorias (SIN SALIRSE)
   let randomX = randomBetween(randomRadius, canvasMultiple.width - randomRadius);
   let randomY = randomBetween(randomRadius, canvasMultiple.height - randomRadius);

   // Se crea un nuevo círculo
   let miCirculoMultiple = new Circle(
     randomX,
     randomY,
     randomRadius,
     "#9e500d",   // Color del borde
     i + 1,       // Texto (1 al 5)
     "#f29a4e",   // Color de relleno
     5            // Ancho del borde
   );

   // Se guarda el círculo en el arreglo
   arrayCircle.push(miCirculoMultiple);

   // Se dibuja el círculo en el canvas
   arrayCircle[i].draw(ctxMultiple);
 }



