import express from 'express';


/** Configure the view engine for the Express application.
 *
 * @param app
 */
const configureViewEngine = (app) => {
    app.use(express.static('./src/public'));
    app.set('view engine', 'ejs');
    app.set('views', './src/views');
}

export default configureViewEngine;
