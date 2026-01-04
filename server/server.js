const express = require('express')
const app = express()
const port = 3000
const http = require('http'); // Add this

const { Server, Socket } = require("socket.io");
const translateService = require('./services/translator.service');

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "http://localhost:5173" }
});

io.on("connection", (socket) => {
  socket.on("translate", async ({ sentence, targetLang }) => {
    const translated = await translateService(
      sentence,
      targetLang
    );
    
    socket.emit("translation", {
      original: sentence,
      translated
    })
  })

  socket.on("disconnect", () => {
    console.log("Client disconnect")
  });
})



server.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
