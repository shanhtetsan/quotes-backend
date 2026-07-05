const { DataTypes } = require('sequelize');
const db = require('../db');

const Quote = db.define('Quote', {
  text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Quote;
