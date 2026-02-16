import { User } from "../model/User.js";
import jwt from "jsonwebtoken";
import TryCatch from "../middlewares/trycatch.js";
import { AuthenticateRequest } from "../middlewares/isAuth.js";
import { oauth2Client } from "../config/googleConfig.js";
import axios from "axios";

export const loginUser = TryCatch(async (req, res) => {

    const { code } = req.body;
    if (!code) {
        return res.status(400).json({ message: "Code is required" });
    }

    const googleRes = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(googleRes.tokens);

    // const googleUser=await oauth2Client.request({
    //     url:"https://www.googleapis.com/oauth2/v1/userinfo",
    //     params:{
    //         alt:"json"
    //     }
    // })


    const userRes = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`)

    const { email, name, picture } = userRes.data;
    if (!name || !email || !picture) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.exists({ email });  // new add kra hai.
    if (user) {
        return res.status(500).json({ message: "user with this email already exists" })
    }
    const newUser = new User({
        name,
        email,
        image: picture

    })

    const token = jwt.sign({ newUser }, process.env.SECRET_KEY as string, { expiresIn: "3h" });
    await newUser.save();
    res.status(200).json({ message: "Login Successful", user: newUser, token });

})


const allowedRoles: string[] = ["customer", "rider", "seller"];

type Role = (typeof allowedRoles)[number];



export const addUserRole = TryCatch(async (req: AuthenticateRequest, res) => {

    if (!req.user?._id) {
        return res.status(401).json({ message: "Unauthorized" })

    }


    const { role } = req.body as { role: Role };
    if (!role || !allowedRoles.includes(role)) {
        return res.status(400).json({ message: "Invalid role" })
    }

    if (!allowedRoles.includes(role)) {
        return res.status(400).json({ message: "Invalid role" })
    }


    const user = await User.findByIdAndUpdate(req.user._id, { role }, { new: true });

    if (!user) {
        return res.status(400).json({ message: "Failed to add role" })

    }

    const token = jwt.sign({ user }, process.env.SECRET_KEY as string, { expiresIn: "3h" });

    return res.status(200).json({ message: "Role added successfully", user, token });

})


export const myProfile = TryCatch(async (req: AuthenticateRequest, res) => {
    if (!req.user?._id) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    const user = await User.findById(req.user._id);
    return res.status(200).json({ message: "Profile fetched successfully", user });
})



export const totalUser = async () => {
    console.log("Total User");
    const userCount = await User.aggregate([
        {
            $group: {
                _id: null,
                total: {
                    $sum: 1
                }
            }
        }
    ])
    console.log(userCount);
    return userCount;
}


