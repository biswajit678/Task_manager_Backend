export const sendResponse = (res, { status = 200, success, message, data = {}, token }) => {
    
    const response = { success, message, data };
    if (token) response.token = token;

    return res.status(status).json(response);

};

export const wrapAsync = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};

export const validationError = (res, message) => {
    return sendResponse(res, {
        status: 400,
        success: false,
        message
    });
};