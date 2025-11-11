import express from 'express';
import homeController from '../controller/homeController';
import userController from '../controller/userController';



const router = express.Router();

const initializeWebRoutes = (app) => {
    router.get('/', homeController.homeController);
    router.get('/user', userController.userController)
    router.post('/user/create-user', userController.handleCreateNewUser);
    router.post('/user/delete-user/:id', userController.handleDeleteUser);
    router.get('/user/getUpdate-user/:id', userController.handleGetUserById);
    router.post('/user/update-user', userController.handleUpdateUser);


    return app.use('/', router);
}

export default initializeWebRoutes;