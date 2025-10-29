import catchAsync from "../../utils/catchAsync.js";
import httpStatus from "http-status-codes";
import { AuthServices } from "./atuh.services.js";
const login = catchAsync(async (req, res, next) => {
    const data = await AuthServices.login(req.body, res);
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "user logged in successfully",
        data
    });
});
const me = catchAsync(async (req, res, next) => {
    const data = await AuthServices.me(req, res);
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "user is logged in",
        data
    });
});
const logout = catchAsync(async (req, res, next) => {
    res.clearCookie("accessToken");
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "user looged out successfully",
    });
});
const sendOtp = catchAsync(async (req, res, next) => {
    const otpSend = await AuthServices.sendOtp(req, res);
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "user Otp successfully",
    });
});
const verifyOtp = catchAsync(async (req, res, next) => {
    const otpSend = await AuthServices.verifyOtp(req, res);
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Verified  successfully",
    });
});
export const AuthController = {
    login,
    me,
    logout,
    sendOtp,
    verifyOtp
};
//# sourceMappingURL=atuh.controller.js.map