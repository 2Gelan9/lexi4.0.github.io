/* config.js — TODO lo que personalizas está aquí: fechas, textos, recuerdos y rutas de recursos */
/* ======= PERSONALIZA AQUÍ ======= */
const NAME = "mi amor";
const NOMBRE = "Alexandra";               // nombre que forman los lirios
const ANN = {d:23, m:2, y:2026};                       // 23-02-26
const DEDIC = "Cada rosa es un día contigo; cada día, una razón más para amarte.";
const PLAYLIST_URL = "https://open.spotify.com/playlist/2dRb1H0quYlkz2rlesM1PL?si=086a7ce872274d51";      // ← pon aquí el link de tu playlist
const LETTER = ["Mi eterna primavera; desde que llegaste, todo en mí volvió a florecer. Hasta en los días grises, tú eres el color que no se va…",
  "Gracias por cada risa, por cada abrazo y por volver a elegirnos. Contigo aprendí que el amor se cuida, se riega y se deja crecer…",
  "Que nunca se acabe nuestra primavera. Te amo hoy, mañana y en todas las estaciones, mi muñequita linda… 💜"];
const FIRMA = "Tuyo siempre, pato 💜";
const LIBRO = new Date(2026, 11, 28, 10, 0, 0);       // 28-dic-2026, 10:00 am (hora del dispositivo)
const COLLAGE = [{t:"Recuerdo 1",c:"Desde el primer día supe que contigo mi vida cambiaría para siempre, y lo hizo hermoso.",i:"recursos/imagenes/Recuerdo 1.jpg"},{t:"Recuerdo 2",c:"Tu sonrisa es mi lugar favorito del mundo y quiero quedarme a vivir siempre en ella.",i:"recursos/imagenes/Recuerdo 2.jpg"},{t:"Recuerdo 3",c:"Contigo hasta los días más simples se convierten en recuerdos que quiero guardar toda la vida.",i:"recursos/imagenes/Recuerdo 3.jpg"},{t:"Recuerdo 4",c:"Cada abrazo tuyo es mi refugio favorito, el único rincón donde todo en mí se calma.",i:"recursos/imagenes/Recuerdo 4.jpg"},{t:"Recuerdo 5",c:"Gracias por llegar a mi mundo gris y pintarlo con todos los colores que no conocía.",i:"recursos/imagenes/Recuerdo 5.jpg"},{t:"Recuerdo 6",c:"Si volviera a nacer, te elegiría otra vez en cada vida y en cada universo, siempre.",i:"recursos/imagenes/Recuerdo 6.jpg"},{t:"Recuerdo 7",c:"Mis momentos favoritos del día son todos aquellos en los que estoy a tu lado, bonita.",i:"recursos/imagenes/Recuerdo 7.jpg"},{t:"Recuerdo 8",c:"Eres la casualidad más bonita que me pasó y la decisión más acertada de mi corazón.",i:"recursos/imagenes/Recuerdo 8.jpg"},{t:"Recuerdo 9",c:"Mientras estés conmigo, cualquier lugar del mapa se convierte en mi sitio favorito para quedarme eternamente.",i:"recursos/imagenes/Recuerdo 9.jpg"},{t:"Recuerdo 10",c:"Aprendí contigo que amar es cuidar, esperar, perdonar y volver a elegirnos juntos todos los días.",i:"recursos/imagenes/Recuerdo 10.jpg"},{t:"Recuerdo 11",c:"Nuestra historia no es perfecta, pero es real, es nuestra, es la que elijo escribir contigo.",i:"recursos/imagenes/Recuerdo 11.jpg"},{t:"Recuerdo 12",c:"Tus ojos son mi hogar y, cada vez que me miras, siento que por fin llegué.",i:"recursos/imagenes/Recuerdo 12.jpg"},{t:"Recuerdo 13",c:"Si el amor tuviera un sonido, sonaría igual que tu risa llenando todos mis días grises.",i:"recursos/imagenes/Recuerdo 13.jpg"},{t:"Recuerdo 14",c:"No importa la distancia ni el tiempo, mi corazón sabe el camino de regreso a ti.",i:"recursos/imagenes/Recuerdo 14.jpg"},{t:"Recuerdo 15",c:"Quiero envejecer a tu lado, contando estrellas, riendo de todo y abrazándote cada noche sin prisa.",i:"recursos/imagenes/Recuerdo 15.jpg"},{t:"Recuerdo 16",c:"Eres mi hogar favorito y la razón por la que sonrío cada mañana, mi vida entera.",i:"recursos/imagenes/Recuerdo 16.jpg"}];
const HEART_PNG = "recursos/imagenes/corazon.png";                                  // opcional: png de corazón para la lluvia
const MEMS = [  // t = título · d = fecha o subtítulo · x = texto · i = foto en recursos/imagenes
  {t:"Nuestra primera salida",d:"Diciembre 18 del 2025",x:"Estaba nervioso y feliz a la vez…",i:"recursos/imagenes/Nuestra primera salida.jpg"},
  {t:"Tu cumpleaños",d:"Tu día especial 18 de junio 🎂",x:"El día en que el mundo recibió a la persona más hermosa…",i:"recursos/imagenes/Tu cumpleaños.jpg"},
  {t:"Nuestra reconciliación",d:"Cuando volvimos a elegirnos",x:"Lo más bonito de caer es levantarnos juntos.",i:"recursos/imagenes/Nuestra reconciliación.jpg"},
  {t:"Tu sonrisa",d:"Enero 2026",x:"El primer ramo de flores que te di…",i:"recursos/imagenes/Tu sonrisa.jpg"},
  {t:"Diez meses",d:"23 de diciembre de 2026",x:"Por más recomienzos inolvidables…",i:"recursos/imagenes/Diez meses.jpg"},
  {t:"Nuestro viaje",d:"18 de julio del 2026 - Cuzco",x:"Quiero mil aventuras más a tu lado…",i:"recursos/imagenes/Nuestro viaje.jpg"},
  {t:"Un día cualquiera",d:"25 de mayo 2026",x:"Contigo hasta lo ordinario se siente especial…",i:"recursos/imagenes/Un día cualquiera.jpg"},
  {t:"Nuestro bb",d:"Nuestro pequeño hijo peludo +🐾",x:"Cuidarlo mientras estuvo con nosotros fue una bendición…",i:"recursos/imagenes/Nuestro bb.jpg"},
  {t:"Nuestras salidas",d:"Todas las veces que no quería que acabaran",x:"Cualquier lugar es bonito si es contigo…",i:"recursos/imagenes/Nuestras salidas.jpg"},
  {t:"Nuestro comienzo",d:"23 de febrero de 2026",x:"Aquí empezó la mejor historia de mi vida…",i:"recursos/imagenes/Nuestro comienzo.jpg"}];

/* ---- Archivos de la carpeta recursos/ ----
   Si un archivo no existe se usa un relleno (música sintetizada, imagen de color, etc.) */
const MUSICA = {            // una canción por apartado
  log:"recursos/musica/Tere Naina.mp3",                                    // candado (vacío = música sintetizada)
  gal:"recursos/musica/Stand By Me.mp3",
  tree:"recursos/musica/Dancing in the Moonlight.mp3",
  lil:"recursos/musica/Raindance.mp3",
  mus:"recursos/musica/Il mondo.mp3",
  let:"recursos/musica/Angel Eyes.mp3",
  col:"recursos/musica/Accidentally in Love.mp3"
};
const PDF_CARTA = "recursos/pdf/carta.pdf";        // botón de descarga en la carta
const GIF_LOGIN = "";                              // ej: "recursos/gif/login.gif"
const VIDEO_HISTORIA = "";                         // ej: "recursos/video/nosotros.mp4"
const START = new Date(ANN.y, ANN.m-1, ANN.d);     // inicio de la relación

/* ---- Carta: poemario «Naturalexa» ---- */
const PDF_LISTO = false;   // pon true cuando ya subiste recursos/pdf/carta.pdf: el botón la descargará
const PREMIOS = [          // lo que se desbloquea al ganar el quest (2 jpg en recursos/imagenes)
  {c:"Portada", i:"recursos/imagenes/portada.jpg"},
  {c:"Poema",   i:"recursos/imagenes/poema.jpg"}];
/* Quest «¿Cuánto conoces a tu bb?»: cada ronda toma 5 preguntas al azar y 4 alternativas por pregunta
   (la correcta + 3 al azar de "mal"). ok = respuesta correcta; mal = alternativas equivocadas. */
const QUIZ = [
  {q:"¿Cuál es mi bebida favorita?", ok:"Gatorade de Mandarina", mal:["Gatorade de Maracuyá","Inca Kola","Sporade de Mandarina","Gatorade de Limón","Té helado"]},
  {q:"¿Cuál es mi snack favorito?", ok:"Inka Chips de Cebolla y Queso", mal:["Inka Chips de Camote","Doritos de queso","Cheetos","Papitas Lays clásicas","Piqueo Snax"]},
  {q:"¿Cuándo es mi onomástico?", ok:"29 de diciembre", mal:["28 de diciembre","30 de diciembre","1 de enero","27 de diciembre","23 de diciembre"]},
  {q:"¿Cuál es mi videojuego favorito?", ok:"Red Dead Redemption II", mal:["GTA V","The Last of Us","Cyberpunk 2077","God of War","Minecraft"]},
  {q:"¿Cuál es mi canción favorita?", ok:"Vrol – Sunset Sons", mal:["Accidentally in Love – Counting Crows","Riptide – Vance Joy","Sunset Lover – Petit Biscuit","Electric Love – BØRNS","Eres mi sueño – Los Auténticos Decadentes"]},
  {q:"¿Cuál es mi película favorita?", ok:"Rango", mal:["Shrek","Madagascar","Cars","Kung Fu Panda","Toy Story"]},
  {q:"¿Cuál es mi serie favorita?", ok:"Breaking Bad", mal:["Better Call Saul","Peaky Blinders","Dark","Stranger Things","The Walking Dead"]},
  {q:"¿Cuál es mi deporte favorito?", ok:"Natación", mal:["Fútbol","Básquet","Vóley","Ciclismo","Tenis"]},
  {q:"¿De qué color son mis ojos?", ok:"Negros xD", mal:["Marrones claros","Verdes","Color miel","Azules","Grises"]},
  {q:"¿Cuántos años tengo?", ok:"21", mal:["20","22","23","19","24"]},
  {q:"¿Cuál es el auto de mis sueños?", ok:"Nissan Skyline GT-R R34 V-Spec", mal:["Toyota Supra MK4","Mazda RX-7 FD","Mitsubishi Lancer Evo IX","Honda NSX","Subaru Impreza WRX STI"]}
];
const QUIZ_N = 5;          // preguntas por ronda
const COLLAGE_FIN = "Te amumuuuu mi bonita <3";   // frase final bajo las 16 fotos

/* ---- Iconos (carpeta recursos/iconos) ----
   Un archivo por apartado. Aquí pones el NOMBRE (sin extensión); se prueba png, svg, webp, jpg, jpeg, gif e ico.
   Se usan como ícono de la pestaña del navegador (el menú de abajo conserva sus emojis). */
const ICON_DIR = "recursos/iconos/";
const ICON_EXT = ["png","svg","webp","jpg","jpeg","gif","ico"];
const ICONOS = {log:"candado", gal:"galaxia", tree:"arbol", lil:"lirios", mus:"playlist", let:"carta", col:"historia"};
