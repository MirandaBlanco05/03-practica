require('dotenu').contig();
const {sequelize} = require('sequelize');
const sequelize = new Sequelize (
   'mirande','postgres', '20052008', {
    host: process.env.DB_HOST,
    dialect: 'postgres'

   }
);

