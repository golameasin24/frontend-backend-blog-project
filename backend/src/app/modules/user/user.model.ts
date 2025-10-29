import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [2, "Name must be at least 2 characters long"],
        },
            role: {
            type: String,
            enum: ["USER", "ADMIN"],
            default:"USER",
            
        },
        otp: {
            type: String,
            default:" ",
            
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [3, "Password must be at least 6 characters long"],
        },
        avatar: {
            type: String,
            default: "",
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        isPremium: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true, versionKey: "" }
);

// add a pre-save hook to hash password
userSchema.pre("save", async function (next) {
    // 'this' is the document being saved
    // skip hashing if password not modified (e.g., updating other fields)
    if (!this.isModified("password")) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (this as any).password = await bcrypt.hash((this as any).password, salt);
        next();
    } catch (err) {
        next(err as Error);
    }
});

export const User = mongoose.model("User", userSchema);

