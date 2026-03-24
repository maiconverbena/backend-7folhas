const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🔥 CONFIG (depois vamos trocar)
const JWT_SECRET = "123456";
const MONGO_URI = "mongodb+srv://7folhas:Senha123@cluster0.70nyzyx.mongodb.net/7folhas?retryWrites=true&w=majority";
// 📦 MODEL
const User = mongoose.model("User", {
  email: String,
  password: String,
});

// 🔗 CONECTAR BANCO
mongoose.connect(MONGO_URI).then(() => {
  console.log("Mongo conectado");
});

// 📝 REGISTRO
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const user = new User({ email, password: hash });
  await user.save();

  res.json({ message: "Usuário criado" });
});

// 🔐 LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).json({ error: "Usuário não encontrado" });

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) return res.status(400).json({ error: "Senha inválida" });

  const token = jwt.sign({ id: user._id }, JWT_SECRET);

  res.json({ token });
});

// 🚀 START
app.listen(3000, () => console.log("Servidor rodando"));