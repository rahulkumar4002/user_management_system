const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');

const app = express();

// ===============================
// DB
// ===============================
const sequelize = require('./config/db');

// ===============================
// Routes
// ===============================
const userRoutes = require('./routes/userRoutes');

// ===============================
// Middleware
// ===============================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ===============================
// Handlebars
// ===============================
app.engine(
  'hbs',
  exphbs.engine({
    extname: 'hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
  })
);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// ===============================
// ROUTES (IMPORTANT)
// ===============================
app.use('/', userRoutes);   // 👈 THIS LINE IS MUST

// ===============================
// Server
// ===============================
const PORT = 5000;

sequelize.sync().then(() => {
  console.log('Database synced ✅');
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
