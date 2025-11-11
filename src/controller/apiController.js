import apiUserService from '../service/apiUserService';



/**
 * EM: Error message
 * EC: Error code
 * DT: Data
 */


const testApi = (req, res) => {
    return res.status(200).json({
        message: "API is working",
        data:"data sample"
    });
}


const registerUser = async (req, res) => {
    console.log(">>> Call register user api", req.body);
    let {email, username, password, phone} = req.body.userData;
    console.log(">>> Call register user api:", email, username, password, phone);

    try {
        if (!email || !username || !password) {
            return res.status(200).json({
                EM: "Missing required parameters",
                EC: 1,
                DT: ""
            });
        }
        if (password && password.length < 3 ) {
            return res.status(200).json({
                EM: "Password is too short, need at least 3 characters",
                EC: 1,
                DT: ""
            });
        }
        // Call Service to create new user in database
        let data = await apiUserService.registerNewUser(req.body.userData);
        return res.status(200).json({
            EM: data.EM,
            EC: data.EC,
            DT: ""
        });

    }
    catch (error) {
        return res.status(500).json({
            EM: "Something wrongs in service",
            EC: -1,
            DT: ""
        });
    }
}

module.exports = {
    testApi,
    registerUser
}