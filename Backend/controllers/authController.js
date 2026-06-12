const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const publicUser = (user) => {
  const data = user.toObject();
  delete data.password;
  return data;
};

const isDbReady = () => mongoose.connection.readyState === 1;

exports.register = async(req,res)=>{

    try{
        if (!isDbReady()) {
            return res.status(503).json({
                message: "Database is not connected. Please start MongoDB or check MONGO_URI."
            });
        }

        const {name,email,password,role}=req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email, and password are required"
            });
        }

        const exist = await User.findOne({email});

        if(exist){
            return res.status(400).json({
                message:"User Already Exists"
            });
        }

        const hashPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password:hashPassword,
            role
        });

        res.status(201).json({
            message: "User registered successfully",
            user: publicUser(user)
        });

    }
    catch(error){
        console.error("Register error:", error);
        res.status(500).json({
            message: error.message || "Registration failed"
        });
    }
    
}

exports.login = async (req, res) => {
  try {
    if (!isDbReady()) {
      return res.status(503).json({
        message: "Database is not connected. Please start MongoDB or check MONGO_URI."
      });
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User Not Found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: publicUser(user)
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: error.message || "Login failed"
    });
  }
};
