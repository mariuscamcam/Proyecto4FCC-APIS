const express = require('express')
const app = express()
const cors = require('cors')
require('dotenv').config()

app.use(cors())
app.use(express.static('public'))
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
})


// =========================================================
// ===============  EXERCISE TRACKER API  ==================
// =========================================================

// "Base de datos" en memoria:
let users = [];
let exercises = {}; // exercises[_id] = []

// Helper para crear IDs
const generateId = () => Math.random().toString(16).slice(2);


// ---------------------------------------------------------
// 1–3. Crear usuario POST /api/users
// ---------------------------------------------------------
app.post('/api/users', (req, res) => {
  const username = req.body.username;
  const _id = generateId();

  const newUser = { username, _id };
  users.push(newUser);
  exercises[_id] = [];

  res.json(newUser);
});


// ---------------------------------------------------------
// 4–6. Obtener todos los usuarios GET /api/users
// ---------------------------------------------------------
app.get('/api/users', (req, res) => {
  res.json(users);
});


// ---------------------------------------------------------
// 7–8. Agregar ejercicio POST /api/users/:_id/exercises
// ---------------------------------------------------------
app.post('/api/users/:_id/exercises', (req, res) => {
  const user = users.find(u => u._id === req.params._id);

  if (!user) return res.json({ error: "User not found" });

  const { description, duration, date } = req.body;

  const exercise = {
    description: description,
    duration: Number(duration),
    date: date ? new Date(date) : new Date()
  };

  exercises[user._id].push(exercise);

  res.json({
    _id: user._id,
    username: user.username,
    description: exercise.description,
    duration: exercise.duration,
    date: exercise.date.toDateString()
  });
});


// ---------------------------------------------------------
// 9–16. Obtener logs GET /api/users/:_id/logs
// ---------------------------------------------------------
app.get('/api/users/:_id/logs', (req, res) => {
  const user = users.find(u => u._id === req.params._id);

  if (!user) return res.json({ error: "User not found" });

  let logs = exercises[user._id];

  // Filtros opcionales
  const { from, to, limit } = req.query;

  if (from) {
    const fromDate = new Date(from);
    logs = logs.filter(e => e.date >= fromDate);
  }

  if (to) {
    const toDate = new Date(to);
    logs = logs.filter(e => e.date <= toDate);
  }

  if (limit) {
    logs = logs.slice(0, Number(limit));
  }

  const formattedLogs = logs.map(e => ({
    description: e.description,
    duration: e.duration,
    date: e.date.toDateString()
  }));

  res.json({
    _id: user._id,
    username: user.username,
    count: formattedLogs.length,
    log: formattedLogs
  });
});


// =========================================================
// ===============   START SERVER   =========================
// =========================================================

const listener = app.listen(process.env.PORT || 5000, '0.0.0.0', () => {
  console.log('Your app is listening on port ' + listener.address().port)
})
