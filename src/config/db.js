import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();


const dbConfig = {
    database: process.env.DATABASE || 'postgres',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    host: process.env.DB_HOST || 'localhost',
    dialect: process.env.DB_DIALECT || 'postgres'
};

// Option 3: Passing parameters separately (other dialects)
const sequelize = new Sequelize( dbConfig.database, dbConfig.username, dbConfig.password,{
    host: dbConfig.host || 'localhost',
    dialect: dbConfig.dialect || 'postgres'
});


const connection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

export default connection;
