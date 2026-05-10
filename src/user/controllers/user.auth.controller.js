import User from "../../model/user.auth.model.js";
import {sendResponse, validationError, wrapAsync} from "../../utils/helper.js"
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });
};

export const createAccount = wrapAsync(async (req, res) => {
    const {name, email, password, phone} = req.body;

    if(!name || !email || !password ){
        return validationError(res, "All fields are required")
    };

    const user = await User.findOne({ email });

    if (user) {
        return validationError(res, "User Already Exist");
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
        name,
        email,
        phone,
        password: hashedPassword
    });

    const token = generateToken(newUser._id);
    
    sendResponse(res, {
        status: 201,
        success:true,
        message:"Account created Successfully",
        data:{
            _id:newUser._id,
            name:newUser.name,
            email:newUser.email,
            token,
        },
        });
});

export const login = wrapAsync(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return validationError(res, "Email and password required");
    }

    const user = await User.findOne({ email })
    if (!user) {
        return validationError(res, "User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return validationError(res, "Incorrect Password");;
    }

    const token = generateToken(user._id);

    sendResponse(res, {
        status:200,
        successL:true,
        message:"Login Successful",
        data: {
            _id: user._id,
            email: user.email
        },
        token
    });
});

export const getProfile = wrapAsync(async (req, res) => {
    const userId = req.user.id;

    const getUser = await User.findById(userId);

    if(!getUser){
        return validationError(res, "Account not Found")
    };

    sendResponse(res, {
        status: 200,
        success: true,
        message: "Profile fetched successfully",
        data: getUser
    });
});

export const updateProfilePicture = wrapAsync(async (req, res) => {
    const userId = req.user.id;


})