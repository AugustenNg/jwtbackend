/**
 * Controller: Handle API requests and responses
 * Author: Nguyen Hoang Duc Huy
 */


import apiUserService from '../service/apiUserService';


/**
 * Sample structure of response data
 * EM: Error message
 * EC: Error code
 * DT: Data
 */


const testApi = (req, res) => {
    return res.status(200).json({
        message: "API is working",
        data: "data sample"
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
        if (password && password.length < 3) {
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

    } catch (error) {
        return res.status(500).json({
            EM: "Something wrongs in service",
            EC: -1,
            DT: ""
        });
    }
}

const loginUser = async (req, res) => {
    // console.log(">>> Call login user api", req.body);
    // return res.status(200).json({
    //     message: "Login API is working",
    //     data: "data sample"
    // })

    let {email, password} = req.body;
    // let re = /\S+@\S+\.\S+/;
    // if (email && password) {
    //     if (email) {
    //         if (!re.test(email)) {
    //             console.log("Invalid email format: ", email);
    //             return res.status(200).json({
    //                 EM: "Please enter a valid input format!",
    //             })
    //         }
    //         if (password.length < 3) {
    //             console.log("Password is too short: ", password);
    //             return res.status(200).json({
    //                 EM: "Please recheck your input",
    //             })
    //         }
    //     }
    // }
    try {
        console.log({body: req.body});
        let result = await apiUserService.loginUser(req.body);
        return res.status(200).json({
            EM: result.EM,
            EC: result.EC,
            DT: result.DT ? result.DT : ""
        });
    } catch (error) {
        return res.status(500).json({
            EM: "Something wrongs in service",
            EC: -1,
            DT: ""
        });
    }
};
module.exports = {
    testApi,
    registerUser,
    loginUser
}