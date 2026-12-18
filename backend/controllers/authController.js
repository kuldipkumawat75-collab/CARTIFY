const User = require('../models/User.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail.js');


const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
}

//register user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'user already exists' });

        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);


        const user = new User({ name, email, password: hashedPassword });
       

        await user.save();

        
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const message = `welcome!, to cartify ${name}. your otp for cartify is ${otp}`;

        await sendEmail(email, 'welcome to cartify -your otp for registration', message);
        res.status(201).json({
            id: user._id,
            name: user.name,
            role: user.role,
            email: user.email,
            verified: user.verified,
            token: generateToken(user._id)

        });


    }
    catch (error) {

        console.log("REGISTRATION ERROR",error)
        res.status(500).json({ message: error.message });
    }
};

//loginuser
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                id: user._id,
                name: user.name,
                role: user.role,
                email: user.email,
                verified: user.verified,
                token: generateToken(user._id)
            });
        }
        else {
            res.status(400).json({
                message: 'invalid credentials'
            });
        }

    }
    catch {
        res.status(500).json({ message: "server eror" });
    }
};
const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    }
    catch {
        res.status(500).json({ message: "server error" });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers
};