import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res)=>{
    console.log("Server del mio blog")
    res.send("<h1>Server del mio blog</h1>")
});

app.listen(port, function() {
    console.log("il server è in ascolto sulla porta" + port)
})
