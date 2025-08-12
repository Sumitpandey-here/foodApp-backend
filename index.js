require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoDb = require("./db");
const router = require("./Routes/UserRoutes");
const app = express();
const port = 5000;
app.use(cors());
app.use(express.json());
mongoDb();
app.use(express.static("uploads"));
app.get("/", (req, res) => {  
  res.send("Hello world");
});
app.use("/", router);

app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});
