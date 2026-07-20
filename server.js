const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
console.log("PORT =", process.env.PORT);
// console.log("MONGO_URI =", process.env.MONGO_URI);
// console.log("MONGO_URI =", process.env.MONGO_URI);

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(cors());
app.use(express.json());

const quizRoutes = require("./routes/quizroutes");
const resultRoutes = require("./routes/resultRoutes");

app.use("/api/quizzes", quizRoutes);
app.use("/api/results", resultRoutes);

app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKING");
});

app.get("/", (req, res) => {
    res.send("🚀 QuizVerse Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});