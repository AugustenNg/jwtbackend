import express from 'express';

const router = express.Router();

import apiController from '../controller/apiController';

const initializeApiRoutes = (app) => {
    router.get('/test-api', apiController.testApi);
    router.post('/register-user', apiController.registerUser);
    router.post('/login', apiController.loginUser);
    // router.get('/get-list-users', apiController.getListUsers);
    // router.post('/delete-user', apiController.deleteUser);
    // router.put('/edit-user', apiController.editUser);


    return app.use('/api/v1', router);
}

export default initializeApiRoutes;