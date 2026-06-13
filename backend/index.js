// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connect } = require('./db');
const localesRouter = require('./routes/locales');

const app = express();
app.use(cors());
app.use(express.json());

async function start() {
  const db = await connect();
  app.locals.db = db;

  app.use('/locales', localesRouter);

  const port = process.env.PORT ;
  app.listen(port, () => {
    console.log(`Localization backend listening on ${port}`);
  });
}

start().catch(err => {
  console.error('Failed to start server', err);
  process.exit(1);
});
