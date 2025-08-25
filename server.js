const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;
const http = require('http');
const expressServer = http.createServer(app)

const {Server}=require('socket.io')
const io = new Server(expressServer);

io.on('connection',function(socket){

socket.on('message',function(msg){console.log(msg);})

console.log("connected");

// setTimeout(function(){
// socket.send("Server to client message")    
// },10000)


setInterval(function(){
  let d = new Date();
  let t = d.toLocaleTimeString();  // or d.getTime()
  socket.emit('myevent',t);
}, 1000); // every 1 second




socket.on('disconnect',function(){

        console.log("disconnected");
})


})

app.use(cors());
app.use(express.json());


const path = require('path');

app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'index.html'));
});


expressServer.listen(PORT, () => {
  console.log(`[server] Running on http://localhost:${PORT}`);
});
