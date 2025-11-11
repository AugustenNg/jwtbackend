import express from 'express';
import bodyParser from 'body-parser';

require('dotenv').config();

import connection from "./src/config/db";
import configureViewEngine from "./src/config/viewEngine";
import initializeWebRoutes from "./src/routes/web";
import initializeApiRoutes from "./src/routes/api";
import configCORS from "./src/config/cors";


// Create an instance of the Express application
const app = express();
const PORT = process.env.PORT || 8081;

configCORS(app);

// Configure view engine
configureViewEngine(app);

//configure body-parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


// Test database connection
connection();

// Initialize web routes
initializeWebRoutes(app);
initializeApiRoutes(app);



// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});