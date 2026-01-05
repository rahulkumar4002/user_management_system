

const { Sequelize } = require('sequelize');

// Sequelize instance
const sequelize = new Sequelize(
  'user_management',   // DB name
  'root',              // MySQL username
  'jonsi@123',          // ❗ apna MySQL password
  {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
  }
);

// DB test
sequelize.authenticate()
  .then(() => {
    console.log('MySQL connected ✅');
  })
  .catch(err => {
    console.error('MySQL error ❌', err);
  });

module.exports = sequelize;
