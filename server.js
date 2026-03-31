const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const WORKER_URL = "https://celestinoroutingtool.lucascelestino10017.workers.dev";

// teste
app.get("/", (req, res) => {
  res.send("Relay OK");
});

// proxy
app.all("*", async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: WORKER_URL + req.originalUrl,
      data: req.body,
      headers: {
        ...req.headers,
        host: undefined
      }
    });

    res.status(response.status).send(response.data);

  } catch (err) {
    console.error(err.message);
    res.status(500).send({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Relay rodando na porta", PORT);
});
