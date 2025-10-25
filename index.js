const express = require("express");
const app = express();

app.get("/hello", (req, res) => {
  res.send("hello");
});


app.get("/number", (req, res) => {
  let numbers = "";

  for (let i = 1; i <= 100; i++) {
    numbers += i + " - ";
  }

  res.send(`The numbers are: ${numbers}`);
});
app.get("/suihello/:numper1/:numper2", (req, res) => {
    const num1=req.body.numper1
    // const num2=req.params.numper2
    const total= Number(num1) + Number(num2);
    // console.log(req.params);
  res.send(`The total are: ${total}`);
});
app.get("/test", (req, res) => {
  res.send("you visited test");
});

app.post("/welcom", (req, res) => {
  res.send("you visited welcom");
});
app.delete("/candelet", (req, res) => {
  res.send("you visited delet");
});
app.listen(3000, () => {
  console.log("I am listening on port 3000");
});