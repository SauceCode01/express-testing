
const express = require('express');
const app = express();


app.get("/", (req, res)=>{
    res.send("Hello Worldddd")
})



app.listen(8000, () => {
    console.log("Service is running on port 8080")
})