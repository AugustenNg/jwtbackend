import UserService from "../service/userService";

const handleGetUserList = async () => {
    try {
        // return res.status(200).json({ users });
        return await UserService.getUserList();
    } catch (error) {
        console.error('Error fetching user list:', error);
        // return res.status(500).json({ error: 'Database fetch error' });
        return console.error('Error fetching user list:', error);
    }
}
//User controller

const userController = async (req, res) => {
    let userList = await handleGetUserList();
    console.log('>> Check User List', userList);
    return res.render("user.ejs", {users: userList});

}

// Create New User with async/await and proper error handling
const handleCreateNewUser = async (req, res) => {
    try {
        const {username, email, password} = req.body || {};

        // Basic validation & trimming
        const u = username?.toString().trim();
        const e = email?.toString().trim();
        const p = password?.toString();

        // Call service which returns an object on success or throws an error
        const result = await UserService.CreateNewUser(u, e, p);

        // Return the required success message with username
        // return res.status(201).json({ message: result.message, username: result.username });
        return res.redirect('/user');
    } catch (error) {
        console.error('Error inserting user:', error);
        // If service attached a statusCode, use it, otherwise 500
        const status = error?.statusCode || 500;
        const msg = error?.message || 'Database insert error';
        return res.status(status).json({error: msg});
    }

};

const handleDeleteUser = async (req, res) => {
    // Implementation for deleting a user
     console.log(">>> check id", req.params.id);
     await UserService.deleteUserById(req.params.id);
     return res.redirect('/user');
}


const handleGetUserById = async (req, res) => {
    // Implementation for getting a user by ID
    let id = req.params.id;
    console.log(">>> check id", id);
    let userData = await UserService.getUserById(id);
    console.log(">>> check userData", userData);
    return res.render('update-user.ejs', {user: userData});
}
const handleUpdateUser = async (req, res) => {
    // Implementation for updating a user

    let {id, username, email} = req.body;
    console.log(">>> check data", id, username, email);
    await UserService.updateUserById(id, username, email);
    return res.redirect('/user');
}

module.exports = {
    userController,
    handleCreateNewUser,
    handleGetUserList,
    handleDeleteUser,
    handleUpdateUser,
    handleGetUserById
};