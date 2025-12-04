require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const moviesRouter = require('./routes/movies');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

(async () => {
  await connectDB(process.env.MONGO_URI);

  app.use('/api/movies', moviesRouter);

  app.get('/', (req, res) => res.send('API Movies funcionando'));

  app.listen(PORT, () => console.log(`Server arrancado en puerto ${PORT}`));
})();
