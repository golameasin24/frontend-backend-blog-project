import type { Request, Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth } from "./auth.interface.js";
import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken"
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken.js";
import { generateOTP } from "../../utils/generateOtp.js";
import { email } from "zod";

const login = async (payload: IAuth, res: Response) => {
    const { email, password } = payload;

    const isUserExist = await User.findOne({ email });

    if (!isUserExist) {
        res.status(401).json({
            status: "error",
            message: "email doesn't match"
        });
        return false;
    }

    const isPasswordMatch = await bcrypt.compare(password, (isUserExist?.password as string));

    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            message: "password doesn't match",
        });
        // return false
    }


    const tokenPayload = {
            name: isUserExist?.name,
            email: isUserExist?.email,
            avatar: isUserExist?.avatar,
            isVerified: isUserExist?.isVerified,
            isPremium: isUserExist?.isPremium
      }

 const accessToken = createAccessToken (tokenPayload)
      res.cookie ("accessToken", accessToken,{

         httpOnly:true,
         secure: false
      })

      return {accessToken}

}




const me = async (req: Request, res: Response) => {

  const isAccessToken = req.cookies.accessToken;

  if (!isAccessToken){

    res.status(401).json({

        status: "error",
        message: "user is not logged in"
    })
  }

  const isvarified = verifyAccessToken (isAccessToken)

  return isvarified;
}




const sendOtp= async (req: Request, res: Response) => {

  const user = await User.findOne ({email: req.body.email});

  if (!user) {
            res.status(404).json({

                status: "error",
                message: "user doesn't exist"
            })
     }

     //Send Email to this user;
     const updateUser = await User.updateOne (

        {email: user?. email },
        {$set: {otp: generateOTP ()}}

     )
  
    const accessToken = createShortAccessToken ({

        email: user?.email,
    })
      res.cookie ("accessToken", accessToken,{

         httpOnly:true,
         secure: false
      })
      

}



const verifyOtp= async (req: Request, res: Response) => {
    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken){

            res.status(401).json({

                status: "error",
                message: "Invalid User"
            })
        }
    

  
  const isvarified = verifyAccessToken (isAccessToken)

    if (!isvarified){

            res.status(401).json({

                status: "error",
                message: "Unothorized user"
            })
        }
    
 const user =await User.findOne ({email: (isvarified as JwtPayload).email});

  if (!user) {
            res.status(401).json({

                status: "error",
                message: "user doesn't exist"
            })
     }
     
     if(user?.otp != req.body.otp) {

        res.status(401).json ({
            status: "error",
            message: "OTP doesn't match"
        })
     }

     //Send Email to this user;
    
    const tokenPayload = {
            name: user?.name,
            email: user?.email,
            avatar: user?.avatar,
            isVerified: user?.isVerified,
            isPremium: user?.isPremium,
            role:user?.role
      }

 const accessToken = createAccessToken (tokenPayload)
      res.cookie ("accessToken", accessToken,{

         httpOnly:true,
         secure: false
      })
      

}


export const AuthServices = {
    login,
    me,
    sendOtp,
    verifyOtp
}