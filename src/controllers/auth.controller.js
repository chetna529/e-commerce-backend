const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const {User} = require('../../models');


const register = async (req,res) =>{
     console.log("BODY:", req.body);
     console.log("HEADERS:", req.headers['content-type']);
    try {
        const { name, email, password, role} = req.body;
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(400).json({message : "User already exists"});
    }
    const hashPassword = await bcrypt.hash(password,10);
    const user = await User.create({
        name,
        email,
        password: hashPassword
    });
    return res.status(201).json({message : "User registered successfully" ,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
    } catch (error) {
        console.error(error);
        return res.status(500).json({message : "Internal server error"});
    }
}; 

const login = async (req,res) =>{
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(400).json({message : "Invalid email or password"});
        } 
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({message : "Invalid email or password"});
        }
        const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        return res.status(200).json({message : "Login successful" ,
        token });
    } catch (error) {
        console.error(error);
        return res.status(500).json({message : "Internal server error"});
    };
};

module.exports = {
    register,
    login
};