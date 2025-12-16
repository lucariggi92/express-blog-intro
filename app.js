import express from "express";
import monumentiSanCataldo from "./data/data";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
    console.log("Server del mio sito web")
    res.send("<h1>Server del mio sito web</h1>")
});

app.get("/bacheca", (req, res) => {
    const newArray = monumentiSanCataldo.map((monumento) => {
        return {
            ...monumento,
            image: `/images/${monumento.image}.jpg`
        }
    })
    const risposta = {
        info: {
            total: newArray.length,
        },
        results: newArray
    }

    console.log(newArray)
    res.json(risposta)


})

app.listen(port, function () {
    console.log("il server è in ascolto sulla porta" + port)
})
