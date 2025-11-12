import db from "../models/index.js";
import bcrypt from "bcryptjs";
import {Op} from "sequelize";


// Hash password helper
const hashPassword = async (password) => {
    return await bcrypt.hash(password, 10);
};
const checkPassword = async (password, hashed) => {
    return await bcrypt.compare(password, hashed);
}
// CreateNewUser service: validate inputs, hash password, insert into DB and return a result object.

const registerNewUser = async (rawData) => {
    console.log(rawData);
    try {
        //Validate inputs again
        let isEmailExist = await db.User.findOne({
            where: {email: rawData.email}
        });
        let isUsernameExist = await db.User.findOne({
            where: {username: rawData.username}
        });
        let isPhoneExist = await db.User.findOne({
            where: {phone: rawData.phone}
        });
        if (isEmailExist) {
            return {
                EM: "Email is already in use",
                EC: 1
            }
        }
        if (isUsernameExist) {
            return {
                EM: "Username is already in use",
                EC: 1
            }
        }
        if (isPhoneExist) {
            return {
                EM: "Phone number is already in use",
                EC: 1
            }
        }
        // Hash password
        let hashed = await hashPassword(rawData.password);

        // Insert into database

        await db.User.create({
            username: rawData.username,
            email: rawData.email,
            password: hashed,
            phone: rawData.phone
        })

        return {
            EM: "Register new user successfully",
            EC: 0
        }
    } catch (error) {
        console.log(error);
        return {
            EM: "Error from service when creating new user",
            EC: -2
        }
    }
}


const loginUser = async (rawData) => {
    // Validate inputs

    try {
        let user = await db.User.findOne({
            where: {
                [Op.or]: [
                    {email: rawData.valueLogin},
                    {phone: rawData.valueLogin},
                    {username: rawData.valueLogin}
                ]
            }
        });
        if (!user) {
            console.log("Not found user with: ", rawData);
            return {
                EM: "Your input email/phone or password is incorrect",
                EC: 1
            }
        }
        // Compare password
        let check = await checkPassword(rawData.password, user.password);
        if (!check) {
            console.log("Password isn't correct: ", rawData.password);
            return {
                EM: "Your input email/phone or password is incorrect",
                EC: 1
            }
        }
        // Return result
        console.log("User login successfully: ", user);
        return {

            EM: "Login successfully",
            EC: 0,
            DT: {
                id: user.id,
                username: user.username,
                email: user.email,
                phone: user.phone
            }
        }

    } catch (error) {
        console.log(error);
        return {
            EM: "Error from service when logging in",
            EC: -2
        }
    }
}
module.exports = {
    registerNewUser,
    loginUser
}