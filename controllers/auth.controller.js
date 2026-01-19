import User from "../models/User.js"
import Role from "../models/Role.js"
import bcrypt from "bcryptjs";

class authController {
    async registration(req, res) {
        try {
            const {username, password} = req.body;
            const candidate = User.findOne({username})
            if (candidate) {
               return res.status(400).json({message: 'User with this name already exists'});
            }
            const user = new User({username, });

        } catch (e) {
            console.log(e)
            res.status(400).json({message: 'Registration failed'});
        }
    }

    async login(req, res) {
        try {

        } catch (e) {
            console.log(e)
            res.status(400).json({message: 'Login failed'});
        }
    }

    async getUsers(req, res) {
        try {

        } catch (e) {
            console.log(e)
            res.status(400).json({message: 'Get users failed'});
        }
    }
}

export default new authController()