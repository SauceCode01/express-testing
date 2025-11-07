const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello Worldddd");
});

app.get("/info", (req, res) => {
  res.send({
    success: true,
    data: {
      name: "John Doe",
      age: 30,
    },
  });
});

app.listen(8000, () => {
  console.log("Service is running on port 8080");
});
