import express from 'express';
const router = express.Router();

import apiController from '../controller/apiController';

const initializeApiRoutes = (app) => {
    router.get('/test-api', apiController.testApi);


    return app.use('/api', router);
}

export default initializeApiRoutes;