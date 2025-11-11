import express from 'express';
const router = express.Router();

import apiController from '../controller/apiController';

const initializeApiRoutes = (app) => {
    router.get('/test-api', apiController.testApi);
    router.post('/register-user', apiController.registerUser);


    return app.use('/api/v1', router);
}

export default initializeApiRoutes;