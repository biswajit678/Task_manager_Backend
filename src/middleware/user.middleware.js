import jwt from "jsonwebtoken";
import User from "../model/user.auth.model.js";
import { sendResponse } from "../utils/helper.js";

export const userAuthenticate = async (req, res, next) => {
    let token;

    try {
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return sendResponse(res, 401, false, "Not authorized, no token provided");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            return sendResponse(res, 401, false, "User not found");
        }

        next();

    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            return sendResponse(res, 401, false, "Invalid token");
        }

        if (error.name === "TokenExpiredError") {
            return sendResponse(res, 401, false, "Token expired, please login again");
        }

        return sendResponse(res, 500, false, "Something went wrong");
    }
};