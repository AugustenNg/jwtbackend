import db from "../models/index.js";
import bcrypt from "bcryptjs";

// Hash password helper
const hashPassword = async (password) => {
    return await bcrypt.hash(password, 10);
};

// CreateNewUser service: validate inputs, hash password, insert into DB and return a result object.
// Service MUST NOT access `res` or other HTTP objects — it throws errors for the controller to handle.
const CreateNewUser = async (u, e, p) => {
    // Basic validation & trimming
    const username = u?.toString()?.trim();
    const email = e?.toString()?.trim();
    const password = p?.toString();

    if (!username || !email || !password) {
        const err = new Error("Missing username, email or password");
        err.statusCode = 400;
        throw err;
    }

    if (username.length > 100 || email.length > 255 || password.length > 200) {
        const err = new Error("One or more fields exceed allowed length");
        err.statusCode = 400;
        throw err;
    }

    const hashed = await hashPassword(password);
// Query using pg Pool
    // const text = 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *';
    // const values = [username, email, hashed];
    //
    // try {
    //     const result = await pool.query(text, values);
    //     // Log the new id for debugging (we still don't return it)
    //     const newId = result?.rows?.[0]?.id ?? null;
    //     if (newId) console.log(`Inserted new user id=${newId} username=${username}`);
    //     // Không trả id theo yêu cầu, chỉ trả thông tin success và username
    //     return { success: true, message: 'Create success', username };
    // } catch (error) {
    //     // Gắn thêm status code cho các lỗi Postgres phổ biến để controller có thể map HTTP status
    //     if (error && error.code === '23505') { // unique_violation
    //         const err = new Error('Email already exists');
    //         err.statusCode = 409;
    //         throw err;
    //     }

    try {
        await db.User.create({
            username: username, email: email, password: hashed
        });
        return {success: true, message: 'Create success', username};
    } catch (error) {
        if (error && error.code === '23505') { // unique_violation
            const err = new Error('Email already exists');
            err.statusCode = 409;
            throw err;
        }
        console.error('Error inserting user in service:', error);
        // Re-throw generic server error
        const err = new Error('Database insert error');
        err.statusCode = 500;
        throw err;
    }
};


const getUserList = async () => {
    //test relationship
    let newUser = await db.User.findAll({
        where: {id: 1},
        include: {
            model: db.Group,
            attributes: ['name', 'description'],
        },
        raw: true,
        nest: true
    })
    console.log('User with id=1:', newUser);


    try {
        let users = [];
        users = await db.User.findAll();
        return users;
    } catch (err) {
        console.error('Error fetching user list:', err);
        throw err;
    }
}

const getUserById = async (id) => {
    try {
        return await db.User.findOne({
            where: {id: id}
        });
    } catch (error) {
        console.error('Error fetching user by id:', error);
        throw error;
    }
};

const deleteUserById = async (id) => {
    // const text = 'DELETE FROM users WHERE id = $1';
    // const values = [id];

    try {
        const result = await db.User.destroy({where: {id: id}});
        return result.rowCount > 0; // returns true if a row was deleted
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
};

const updateUserById = async (id, username, email) => {
    // const text = 'UPDATE users SET username = $1, email = $2 WHERE id = $3';
    // const values = [username, email, id];

    try {
        const result = await db.User.update({username: username, email: email}, {where: {id: id}});
        return result.rowCount > 0; // returns true if a row was updated
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
};


export default {
    hashPassword, CreateNewUser, getUserList, getUserById, deleteUserById, updateUserById
};
