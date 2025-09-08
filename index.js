const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

//Mensaje inicial
app.get("/", (req, res) => {
  return res.json(
    "Bienvenido a la API para realizar conversiones de temperatura"
  );
});

//convertir de celcius a fahrenheit
app.get("/convert/celcius-to-fahrenheit/:value", (req, res) => {
  const celcius = parseFloat(req.params.value);
  const fahrenheit = (celcius * 9) / 5 + 32;
  return res.json({
    "Tu temperatura inicial en celcius es:": celcius,
    "Tu temperatura convertida a fahrenheit es:": fahrenheit,
  });
});

//convertir de fahrenheit a celcius
app.get("/convert/fahrenheit-to-celcius/:value", (req, res) => {
  const fahrenheit = parseFloat(req.params.value);
  const celcius = ((fahrenheit - 32) * 5) / 9;
  return res.json({
    "Tu temperatura inicial en fahrenheit es:": fahrenheit,
    "Tu temperatura convertida a celcius es:": celcius,
  });
});

//Convertidor kilometros a millas
app.get("/convert/km-to-miles/:value", (req, res) => {
  const km = parseFloat(req.params.value);
  const miles = km * 0.621371;
  return res.json({
    "Tu distancia inicial en kilometros es:": km,
    "Tu distancia convertida a millas es:": miles,
  });
});

//Iniciar el servidor
app.listen(port, () => {
  console.log("Servidor escuchando en http://localhost:" + port);
});
