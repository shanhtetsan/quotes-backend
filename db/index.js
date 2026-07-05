const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('postgres://localhost:5432/quotes', {
  logging: false,
});

module.exports = sequelize;
