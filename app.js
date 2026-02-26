const express = require('express');
const path = require('path');
const dateFormat = require('date-format');
const morgan = require('morgan');
const config = require("./config");

const oauthrouter = require("./src");

const app = express();

/* ---------- LOGGER ---------- */
morgan.token('time', () =>
  dateFormat.asString(dateFormat.ISO8601_FORMAT, new Date())
);

app.use(
  morgan('[:time] :remote-addr :method :url :status :res[content-length] :response-time ms')
);

/* ---------- STATIC FILES ---------- */
app.use(express.static(path.join(__dirname, "static")));

/* ---------- ROOT HTML ---------- */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'static/index.html'));
});

/* ---------- OAUTH ROUTES ---------- */
app.use('/oauth', oauthrouter);


/* ---------- 404 HANDLER ---------- */
app.use((req, res) => {
  console.error(`Requested resource ${req.method} ${req.url} not found..!`);
  res.status(404).send("Resource not found..!");
});


/* ---------- SERVER ---------- */
const server = app.listen(config.PORT, () => {
  console.log(`App listening on port ${config.PORT}`);
});

module.exports = server;