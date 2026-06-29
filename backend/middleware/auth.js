import jwt from "jsonwebtoken";

const authUser = async(req, res, next) => {
    try {
        const { token } = req.headers;

        console.log("Received Token:", token);

        if (!token) {
            return res.json({
                success: false,
                message: "No token found"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded Token:", decoded);

        req.body.userId = decoded.id;

        console.log("UserId:", req.body.userId);

        next();

    } catch (error) {
        console.log(error);
        return res.json({
            success: false,
            message: error.message
        });
    }
};

export default authUser;