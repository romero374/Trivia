const preguntas = [
  { id: 1, question: '¿Cuál es el país más grande del mundo?', options: ['China','Rusia','Estados Unidos','Canadá'], answer: 1 },
  { id: 2, question: '¿Cuál es el río más largo del mundo?', options: ['Amazonas','Nilo','Yangtsé','Misisipi'], answer: 1 },
  { id: 3, question: '¿Dónde se encuentra la Torre Eiffel?', options: ['Roma','Londres','París','Berlín'], answer: 2 },
  { id: 4, question: '¿Qué océano es el más grande?', options: ['Atlántico','Pacífico','Índico','Ártico'], answer: 1 },
  { id: 5, question: '¿En qué continente está Egipto?', options: ['Europa','África','Asia','Oceanía'], answer: 1 },
  { id: 6, question: '¿Cuál es la capital de Canadá?', options: ['Toronto','Vancouver','Ottawa','Montreal'], answer: 2 },
  { id: 7, question: '¿Qué país tiene forma de bota?', options: ['España','Grecia','Italia','Portugal'], answer: 2 },
  { id: 8, question: '¿En qué país está el Taj Mahal?', options: ['India','Pakistán','Turquía','Arabia Saudita'], answer: 0 },
  { id: 9, question: '¿Cuál es la capital de Australia?', options: ['Sídney','Canberra','Melbourne','Brisbane'], answer: 1 },
  { id: 10, question: '¿Dónde están las Cataratas del Iguazú?', options: ['Chile y Perú','Brasil y Argentina','México y Guatemala','Colombia y Venezuela'], answer: 1 },

  { id: 11, question: '¿Quién descubrió América?', options: ['Cristóbal Colón','Hernán Cortés','Fernando de Magallanes','Américo Vespucio'], answer: 0 },
  { id: 12, question: '¿En qué año cayó el Imperio Romano de Occidente?', options: ['1492','476 d.C.','1215','800 d.C.'], answer: 1 },
  { id: 13, question: '¿Quién fue el primer presidente de Estados Unidos?', options: ['Thomas Jefferson','George Washington','Abraham Lincoln','John Adams'], answer: 1 },
  { id: 14, question: '¿Qué civilización construyó las pirámides?', options: ['Mayas','Egipcios','Incas','Aztecas'], answer: 1 },
  { id: 15, question: '¿En qué año llegó el hombre a la Luna?', options: ['1975','1969','1959','1983'], answer: 1 },
  { id: 16, question: '¿Quién fue el Libertador de América del Sur?', options: ['José de San Martín','Simón Bolívar','Pancho Villa','Benito Juárez'], answer: 1 },
  { id: 17, question: '¿En qué guerra se usó la bomba atómica?', options: ['Primera Guerra Mundial','Segunda Guerra Mundial','Guerra Fría','Guerra de Vietnam'], answer: 1 },
  { id: 18, question: '¿Quién fue Cleopatra?', options: ['Reina de Egipto','Emperatriz de Roma','Princesa de Grecia','Guerrera vikinga'], answer: 0 },
  { id: 19, question: '¿Qué país fue gobernado por los samuráis?', options: ['China','Japón','Corea','Mongolia'], answer: 1 },
  { id: 20, question: '¿Dónde nació Napoleón Bonaparte?', options: ['Francia continental','Córcega','Sicilia','Grecia'], answer: 1 },

  { id: 21, question: '¿Qué planeta es conocido como el planeta rojo?', options: ['Venus','Marte','Mercurio','Saturno'], answer: 1 },
  { id: 22, question: '¿Cuál es el metal más ligero?', options: ['Aluminio','Litio','Cobre','Hierro'], answer: 1 },
  { id: 23, question: '¿Cuál es el órgano más grande del cuerpo humano?', options: ['Hígado','Corazón','La piel','Pulmones'], answer: 2 },
  { id: 24, question: '¿Qué gas respiramos para vivir?', options: ['Dióxido de carbono','Oxígeno','Nitrógeno','Hidrógeno'], answer: 1 },
  { id: 25, question: '¿Cuál es el animal más rápido del mundo?', options: ['Guepardo','Halcón peregrino','León','Tigre'], answer: 0 },
  { id: 26, question: '¿Qué planeta es el más grande del sistema solar?', options: ['Júpiter','Saturno','Urano','Neptuno'], answer: 0 },
  { id: 27, question: '¿Cuántos huesos tiene el cuerpo humano adulto?', options: ['300','150','206','210'], answer: 2 },
  { id: 28, question: '¿Qué vitamina produce el cuerpo con el sol?', options: ['Vitamina A','Vitamina D','Vitamina C','Vitamina B12'], answer: 1 },
  { id: 29, question: '¿Cuál es el mamífero más grande del mundo?', options: ['Elefante africano','Ballena azul','Hipopótamo','Rinoceronte'], answer: 1 },
  { id: 30, question: '¿Cuál es el elemento químico del oro?', options: ['Go','Ag','Au','Or'], answer: 2 },

  { id: 31, question: '¿Quién dirigió “Titanic”?', options: ['Steven Spielberg','James Cameron','Christopher Nolan','George Lucas'], answer: 1 },
  { id: 32, question: '¿Qué película tiene como personaje a Jack Sparrow?', options: ['Gladiador','Piratas del Caribe','Troya','Robin Hood'], answer: 1 },
  { id: 33, question: '¿Cómo se llama el padre de Simba en El Rey León?', options: ['Scar','Mufasa','Rafiki','Zazú'], answer: 1 },
  { id: 34, question: '¿Qué superhéroe es conocido como “El caballero de la noche”?', options: ['Superman','Spider-Man','Batman','Iron Man'], answer: 2 },
  { id: 35, question: '¿Quién interpretó a Iron Man en Marvel?', options: ['Tom Holland','Robert Downey Jr.','Chris Hemsworth','Chris Evans'], answer: 1 },
  { id: 36, question: '¿Cuál fue la primera película de Disney?', options: ['Pinocho','Blancanieves','Dumbo','Bambi'], answer: 1 },
  { id: 37, question: '¿En qué saga aparece Voldemort?', options: ['El Señor de los Anillos','Harry Potter','Percy Jackson','Narnia'], answer: 1 },
  { id: 38, question: '¿Qué famoso ogro vive en un pantano?', options: ['Hulk','Shrek','Fiona','Troll'], answer: 1 },
  { id: 39, question: '¿En qué país nació Guillermo del Toro?', options: ['Argentina','España','México','Chile'], answer: 2 },
  { id: 40, question: '¿Cómo se llama la nave de Han Solo en Star Wars?', options: ['Estrella de la Muerte','X-Wing','Halcón Milenario','Destructor Estelar'], answer: 2 },

  { id: 41, question: '¿Quién es conocido como el “Rey del Pop”?', options: ['Elvis Presley','Michael Jackson','Prince','Freddie Mercury'], answer: 1 },
  { id: 42, question: '¿Qué grupo británico cantó “Hey Jude”?', options: ['The Rolling Stones','The Beatles','Oasis','Pink Floyd'], answer: 1 },
  { id: 43, question: '¿Quién compuso la Novena Sinfonía?', options: ['Mozart','Beethoven','Bach','Chopin'], answer: 1 },
  { id: 44, question: '¿Cuál es el género musical originario de Jamaica?', options: ['Salsa','Reggae','Merengue','Cumbia'], answer: 1 },
  { id: 45, question: '¿De qué país es la cantante Shakira?', options: ['España','Argentina','Colombia','México'], answer: 2 },
  { id: 46, question: '¿Qué instrumento toca un violinista?', options: ['Guitarra','Piano','Violín','Flauta'], answer: 2 },
  { id: 47, question: '¿Quién interpretó “Rolling in the Deep”?', options: ['Rihanna','Adele','Lady Gaga','Beyoncé'], answer: 1 },
  { id: 48, question: '¿Qué rapero es apodado “Slim Shady”?', options: ['Drake','Eminem','Kanye West','Snoop Dogg'], answer: 1 },
  { id: 49, question: '¿Cuál es el verdadero nombre de Bad Bunny?', options: ['Benito Antonio Martínez Ocasio','Juan Carlos Rivera','Alejandro González','Pedro Luis Torres'], answer: 0 },
  { id: 50, question: '¿Quién canta “Bohemian Rhapsody”?', options: ['ABBA','Queen','Kiss','Aerosmith'], answer: 1 },

  { id: 51, question: '¿Qué país ganó el Mundial de 2010?', options: ['Brasil','España','Alemania','Argentina'], answer: 1 },
  { id: 52, question: '¿Qué deporte practica Michael Jordan?', options: ['Fútbol','Baloncesto','Tenis','Boxeo'], answer: 1 },
  { id: 53, question: '¿En qué país se originó el judo?', options: ['China','Japón','Corea del Sur','Tailandia'], answer: 1 },
  { id: 54, question: '¿Quién ganó más Balones de Oro en el fútbol?', options: ['Cristiano Ronaldo','Lionel Messi','Pelé','Diego Maradona'], answer: 1 },
  { id: 55, question: '¿Cuántos jugadores tiene un equipo de voleibol en cancha?', options: ['5','6','7','4'], answer: 1 },
  { id: 56, question: '¿Quién es conocido como “O Rei” en el fútbol?', options: ['Maradona','Pelé','Zidane','Beckham'], answer: 1 },
  { id: 57, question: '¿En qué ciudad se celebraron los Juegos Olímpicos 2016?', options: ['Tokio','Río de Janeiro','Londres','Beijing'], answer: 1 },
  { id: 58, question: '¿Qué país es famoso por el sumo?', options: ['China','Japón','Corea','Rusia'], answer: 1 },
  { id: 59, question: '¿Qué boxeador es apodado “Money”?', options: ['Muhammad Ali','Floyd Mayweather','Mike Tyson','Manny Pacquiao'], answer: 1 },
  { id: 60, question: '¿Qué deporte se juega en Wimbledon?', options: ['Cricket','Tenis','Fútbol','Rugby'], answer: 1 },

  { id: 61, question: '¿Quién escribió “Don Quijote de la Mancha”?', options: ['Miguel de Cervantes','Gabriel García Márquez','Pablo Neruda','Jorge Luis Borges'], answer: 0 },
  { id: 62, question: '¿Cuál es la saga de libros de J.K. Rowling?', options: ['El Señor de los Anillos','Harry Potter','Las Crónicas de Narnia','Percy Jackson'], answer: 1 },
  { id: 63, question: '¿Quién escribió “Cien años de soledad”?', options: ['Mario Vargas Llosa','Gabriel García Márquez','Isabel Allende','Julio Cortázar'], answer: 1 },
  { id: 64, question: '¿Qué autor escribió “Romeo y Julieta”?', options: ['Miguel de Cervantes','William Shakespeare','John Steinbeck','Mark Twain'], answer: 1 },
  { id: 65, question: '¿Quién es el creador de Sherlock Holmes?', options: ['Agatha Christie','Arthur Conan Doyle','Edgar Allan Poe','Stephen King'], answer: 1 },
  { id: 66, question: '¿Qué libro empieza con “En un lugar de la Mancha”?', options: ['La Ilíada','Don Quijote de la Mancha','El Principito','Cien años de soledad'], answer: 1 },
  { id: 67, question: '¿Quién escribió “El Principito”?', options: ['Antoine de Saint-Exupéry','Victor Hugo','Albert Camus','Jules Verne'], answer: 0 },
  { id: 68, question: '¿Cuál es el género literario de Edgar Allan Poe?', options: ['Romántico','Terror y misterio','Ciencia ficción','Épico'], answer: 1 },
  { id: 69, question: '¿Qué poeta escribió “Veinte poemas de amor y una canción desesperada”?', options: ['Federico García Lorca','Pablo Neruda','Octavio Paz','Jorge Luis Borges'], answer: 1 },
  { id: 70, question: '¿Quién escribió “Alicia en el País de las Maravillas”?', options: ['Lewis Carroll','Charles Dickens','Roald Dahl','C.S. Lewis'], answer: 0 },

  { id: 71, question: '¿Qué animal pone los huevos más grandes?', options: ['Avestruz','Pingüino','Cocodrilo','Gallina'], answer: 0 },
  { id: 72, question: '¿Cuál es el idioma más hablado en el mundo?', options: ['Inglés','Chino mandarín','Español','Hindi'], answer: 0 },
  { id: 73, question: '¿Qué país inventó la pizza?', options: ['Estados Unidos','Italia','Grecia','Turquía'], answer: 1 },
  { id: 74, question: '¿Qué fruta tiene las semillas afuera?', options: ['Manzana','Pera','Fresa','Melón'], answer: 2 },
  { id: 75, question: '¿Cuál es el animal nacional de China?', options: ['Dragón','Panda gigante','Tigre','Órix'], answer: 1 },
  { id: 76, question: '¿Qué país es conocido como “La tierra del sol naciente”?', options: ['Corea','China','Japón','Vietnam'], answer: 2 },
  { id: 77, question: '¿Qué bebida inventaron los chinos hace miles de años?', options: ['Café','Té','Cacao','Cerveza'], answer: 1 },
  { id: 78, question: '¿Cuál es la capital de Islandia?', options: ['Oslo','Reikiavik','Helsinki','Estocolmo'], answer: 1 },
  { id: 79, question: '¿Cuál es la moneda de México?', options: ['Dólar','Euro','Peso mexicano','Real'], answer: 2 },
  { id: 80, question: '¿Qué país tiene más pirámides que Egipto?', options: ['México','Sudán','Perú','Irak'], answer: 1 },

  { id: 81, question: '¿Qué personaje dice “It\'s-a me, Mario”?', options: ['Luigi','Bowser','Mario','Toad'], answer: 2 },
  { id: 82, question: '¿Qué consola lanzó Nintendo en 1989 portátil?', options: ['Game Boy','PlayStation Portable','Nintendo DS','Sega Game Gear'], answer: 0 },
  { id: 83, question: '¿En qué videojuego aparece Pikachu?', options: ['Digimon','Pokémon','Yu-Gi-Oh!','Monster Hunter'], answer: 1 },
  { id: 84, question: '¿Qué héroe de videojuegos lleva la espada “Master Sword”?', options: ['Mario','Link','Samus','Cloud'], answer: 1 },
  { id: 85, question: '¿Qué juego popular tiene el modo “Battle Royale”?', options: ['Tetris','Fortnite','The Sims','Civilization'], answer: 1 },
  { id: 86, question: '¿Quién es el creador de Sonic?', options: ['Nintendo','SEGA','Sony','Microsoft'], answer: 1 },
  { id: 87, question: '¿Qué franquicia incluye a Bowser?', options: ['The Legend of Zelda','Super Mario','Metroid','Kirby'], answer: 1 },
  { id: 88, question: '¿En qué juego hay creepers?', options: ['Roblox','Minecraft','Terraria','Fortnite'], answer: 1 },
  { id: 89, question: '¿Cuál fue la primera consola de PlayStation?', options: ['PS1','PS2','PS3','PS4'], answer: 0 },
  { id: 90, question: '¿Qué juego incluye el mapa llamado “Dust II”?', options: ['Call of Duty','Counter Strike','Valorant','Overwatch'], answer: 1 },

  { id: 91, question: '¿Qué animal hace “muu”?', options: ['Caballo','Vaca','Oveja','Cerdo'], answer: 1 },
  { id: 92, question: '¿De qué color es el cielo en un día despejado?', options: ['Verde','Azul','Rojo','Amarillo'], answer: 1 },
  { id: 93, question: '¿Qué animal dice “cuac”?', options: ['Gallina','Pato','Gato','Cabra'], answer: 1 },
  { id: 94, question: '¿Qué mes tiene 28 días?', options: ['Febrero','Febrero en años no bisiestos','Todos','Marzo'], answer: 2 },
  { id: 95, question: '¿Qué animal puede cambiar de color?', options: ['Perro','Camaleón','Gato','Elefante'], answer: 1 },
  { id: 96, question: '¿Qué día sigue al viernes?', options: ['Domingo','Sábado','Jueves','Martes'], answer: 1 },
  { id: 97, question: '¿Cuál es el opuesto de “frío”?', options: ['Tibio','Calor','Húmedo','Seco'], answer: 1 },
  { id: 98, question: '¿Qué número viene después del 99?', options: ['100','101','99','102'], answer: 0 },
  { id: 99, question: '¿Qué animal dice “guau”?', options: ['Gato','Perro','Pájaro','Vaca'], answer: 1 },
  { id: 100, question: '¿Qué fruta se asocia con Newton y la gravedad?', options: ['Naranja','Manzana','Plátano','Uva'], answer: 1 }
];
let idx = 0, score = 0;
const preguntaDiv = document.getElementById('pregunta');
const opcionesDiv = document.getElementById('opciones');
const siguienteBtn = document.getElementById('siguiente');
const puntajeP = document.getElementById('puntaje');

function cargar(){
  opcionesDiv.innerHTML = '';
  const p = preguntas[idx];
  preguntaDiv.textContent = p.question;
  p.options.forEach((options,i)=>{
    const b = document.createElement('button');
    b.textContent = options; b.className='opcion';
    b.addEventListener('click', ()=> seleccionar(b,i));
    opcionesDiv.appendChild(b);
  });
}
function seleccionar(btn,i){
  const correcto = preguntas[idx].answer;
  document.querySelectorAll('.opcion').forEach(b=>b.disabled=true);
  if(i===correcto){ btn.classList.add('correct'); score++; }
  else { btn.classList.add('wrong'); document.querySelectorAll('.opcion')[correcto].classList.add('correct'); }
  puntajeP.textContent = `Puntaje: ${score}/${preguntas.length}`;
}
siguienteBtn.addEventListener('click', ()=>{
  if(idx < preguntas.length-1){ idx++; cargar(); } else { alert(`Quiz terminado. Puntaje: ${score}/${preguntas.length}`); idx=0; score=0; cargar(); puntajeP.textContent=''; }
});
cargar();
