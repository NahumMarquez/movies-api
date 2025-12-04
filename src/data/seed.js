require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Movie = require('../models/Movie');

const sampleData = [
  { title: "Furia Nocturna", year: 2018, description: "Acción intensa", genres:["Acción","Thriller"], director:"Ana Perez", duration: 110, type:"movie" },
  { title: "Amor en Pandemia", year: 2021, description: "Drama romántico", genres:["Drama","Romance"], director:"Luis Gomez", duration: 95, type:"movie" },
  { title: "La Última Estación", year: 2023, description: "Ciencia ficción", genres:["Sci-Fi","Aventura"], director:"Ana Perez", duration: 130, type:"movie" },
  { title: "Serie de Crimen", year: 2022, description: "Policiaco", genres:["Drama","Crimen"], director:"Carlos Ruiz", duration: 45, type:"series" },
  { title: "Comedia Cotidiana", year: 2019, description: "Risas", genres:["Comedia"], director:"María López", duration: 30, type:"series" },
  { title: "Documental del Siglo", year: 2020, description: "Historia real", genres:["Documental"], director:"Pedro Santos", duration: 60, type:"movie" },
  { title: "Aventuras Épicas", year: 2015, description: "Aventura familiar", genres:["Aventura","Familia"], director:"Luis Gomez", duration: 125, type:"movie" },

  // PELÍCULAS CONOCIDAS
  { title: "Inception", year: 2010, description: "Sueños dentro de sueños", genres:["Sci-Fi","Thriller"], director:"Christopher Nolan", duration: 148, type:"movie" },
  { title: "Avengers: Endgame", year: 2019, description: "La batalla final de los Vengadores", genres:["Acción","Aventura"], director:"Anthony Russo", duration: 181, type:"movie" },
  { title: "Interstellar", year: 2014, description: "Viaje a través del espacio y el tiempo", genres:["Sci-Fi","Drama"], director:"Christopher Nolan", duration: 169, type:"movie" },
  { title: "Titanic", year: 1997, description: "Un romance trágico en alta mar", genres:["Drama","Romance"], director:"James Cameron", duration: 195, type:"movie" },
  { title: "The Dark Knight", year: 2008, description: "Batman contra el Joker", genres:["Acción","Crimen"], director:"Christopher Nolan", duration: 152, type:"movie" },
  { title: "Avatar", year: 2009, description: "Viaje al mundo de Pandora", genres:["Sci-Fi","Aventura"], director:"James Cameron", duration: 162, type:"movie" },
  { title: "Saving Private Ryan", year: 1998, description: "Misión en la Segunda Guerra Mundial", genres:["Bélico","Acción"], director:"Steven Spielberg", duration: 169, type:"movie" },
  { title: "Joker", year: 2019, description: "El origen del icónico villano", genres:["Drama","Crimen"], director:"Todd Phillips", duration: 122, type:"movie" },
  { title: "La La Land", year: 2016, description: "Música, sueños y romance", genres:["Musical","Romance"], director:"Damien Chazelle", duration: 128, type:"movie" },
  { title: "Gladiator", year: 2000, description: "Un general convertido en gladiador", genres:["Acción","Drama"], director:"Ridley Scott", duration: 155, type:"movie" },

  // SERIES CONOCIDAS
  { title: "Breaking Bad", year: 2008, description: "Un profesor se convierte en criminal", genres:["Crimen","Drama"], director:"Vince Gilligan", duration: 47, type:"series" },
  { title: "Stranger Things", year: 2016, description: "Misterios paranormales en un pueblo", genres:["Sci-Fi","Terror"], director:"The Duffer Brothers", duration: 50, type:"series" },
  { title: "The Office", year: 2005, description: "Comedia en una oficina", genres:["Comedia"], director:"Greg Daniels", duration: 22, type:"series" },
  { title: "Game of Thrones", year: 2011, description: "Lucha por el trono de hierro", genres:["Fantasía","Drama"], director:"David Benioff", duration: 55, type:"series" },
  { title: "The Mandalorian", year: 2019, description: "Un cazarrecompensas en el universo Star Wars", genres:["Sci-Fi","Aventura"], director:"Jon Favreau", duration: 40, type:"series" },
  { title: "Friends", year: 1994, description: "Seis amigos viviendo en Nueva York", genres:["Comedia","Romance"], director:"David Crane", duration: 22, type:"series" },
  { title: "The Witcher", year: 2019, description: "Un cazador de monstruos en un mundo fantástico", genres:["Fantasía","Aventura"], director:"Lauren Schmidt", duration: 60, type:"series" },
  { title: "Vikings", year: 2013, description: "Historias épicas de guerreros nórdicos", genres:["Acción","Drama"], director:"Michael Hirst", duration: 45, type:"series" },
  { title: "Sherlock", year: 2010, description: "Adaptación moderna de Sherlock Holmes", genres:["Crimen","Misterio"], director:"Mark Gatiss", duration: 90, type:"series" },
  { title: "Narcos", year: 2015, description: "Historia del narcotráfico en Colombia", genres:["Crimen","Drama"], director:"José Padilha", duration: 50, type:"series" }
];


const run = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Movie.deleteMany({});
    await Movie.insertMany(sampleData);
    console.log('Datos de ejemplo insertados');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
