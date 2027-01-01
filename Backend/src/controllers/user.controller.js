// import httpStatus from "http-status";
// import { User } from "../models/user.model.js";
// import bcrypt, { hash } from "bcrypt"

// import crypto from "crypto"
// import { Meeting } from "../models/meeting.model.js";
// const login = async (req, res) => {

//     const { username, password } = req.body;

//     if (!username || !password) {
//         return res.status(400).json({ message: "Please Provide" })
//     }

//     try {
//         const user = await User.findOne({ username });
//         if (!user) {
//             return res.status(httpStatus.NOT_FOUND).json({ message: "User Not Found" })
//         }


//         let isPasswordCorrect = await bcrypt.compare(password, user.password)

//         if (isPasswordCorrect) {
//             let token = crypto.randomBytes(20).toString("hex");

//             user.token = token;
//             await user.save();
//             return res.status(httpStatus.OK).json({ token: token })
//         } else {
//             return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid Username or password" })
//         }

//     } catch (e) {
//         return res.status(500).json({ message: `Something went wrong ${e}` })
//     }
// }


// const register = async (req, res) => {
//     const { name, username, password } = req.body;


//     try {
//         const existingUser = await User.findOne({ username });
//         if (existingUser) {
//             return res.status(httpStatus.FOUND).json({ message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         const newUser = new User({
//             name: name,
//             username: username,
//             password: hashedPassword
//         });

//         await newUser.save();

//         res.status(httpStatus.CREATED).json({ message: "User Registered" })

//     } catch (e) {
//         res.json({ message: `Something went wrong ${e}` })
//     }

// }


// const getUserHistory = async (req, res) => {
//     const { token } = req.query;

//     try {
//         const user = await User.findOne({ token: token });
//         const meetings = await Meeting.find({ user_id: user.username })
//         res.json(meetings)
//     } catch (e) {
//         res.json({ message: `Something went wrong ${e}` })
//     }
// }

// const addToHistory = async (req, res) => {
//     const { token, meeting_code } = req.body;

//     try {
//         const user = await User.findOne({ token: token });

//         const newMeeting = new Meeting({
//             user_id: user.username,
//             meetingCode: meeting_code
//         })

//         await newMeeting.save();

//         res.status(httpStatus.CREATED).json({ message: "Added code to history" })
//     } catch (e) {
//         res.json({ message: `Something went wrong ${e}` })
//     }
// }


// export { login, register, getUserHistory, addToHistory }


import httpStatus from "http-status";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { User } from "../models/user.model.js";
import { Meeting } from "../models/meeting.model.js";

const isText = (v) => typeof v === "string" && v.trim() !== "";
const fail = (res, status, message) => res.status(status).json({ message });
const serverError = (res, e) => {
    console.error(e);
    return fail(res, 500, "Something went wrong");
};

const login = async (req, res) => {
    const { username, password } = req.body;
    if (!isText(username) || !isText(password))
        return fail(res, httpStatus.BAD_REQUEST, "Please enter username and password");

    try {
        const user = await User.findOne({ username: username.trim() });
        if (!user || !(await bcrypt.compare(password, user.password)))
            return fail(res, httpStatus.UNAUTHORIZED, "Invalid username or password");

        user.token = crypto.randomBytes(20).toString("hex");
        await user.save();
        return res.status(httpStatus.OK).json({ token: user.token });
    } catch (e) {
        return serverError(res, e);
    }
};

const register = async (req, res) => {
    const { name, username, password } = req.body;
    if (![name, username, password].every(isText))
        return fail(res, httpStatus.BAD_REQUEST, "All fields are required");
    if (password.length < 8)
        return fail(res, httpStatus.BAD_REQUEST, "Password must be at least 8 characters");

    try {
        const hashed = await bcrypt.hash(password, 10);
        await User.create({ name: name.trim(), username: username.trim(), password: hashed });
        return res.status(httpStatus.CREATED).json({ message: "User Registered" });
    } catch (e) {
        if (e.code === 11000)
            return fail(res, httpStatus.CONFLICT, "User already exists");
        return serverError(res, e);
    }
};

const findByToken = (token) => (isText(token) ? User.findOne({ token }) : null);

const getUserHistory = async (req, res) => {
    try {
        const user = await findByToken(req.query.token);
        if (!user) return fail(res, httpStatus.UNAUTHORIZED, "Please log in again");
        return res.json(await Meeting.find({ user_id: user.username }));
    } catch (e) {
        return serverError(res, e);
    }
};

const addToHistory = async (req, res) => {
    const { token, meeting_code } = req.body;
    try {
        const user = await findByToken(token);
        if (!user) return fail(res, httpStatus.UNAUTHORIZED, "Please log in again");
        if (!isText(meeting_code))
            return fail(res, httpStatus.BAD_REQUEST, "Meeting code is required");

        await Meeting.create({ user_id: user.username, meetingCode: meeting_code });
        return res.status(httpStatus.CREATED).json({ message: "Added code to history" });
    } catch (e) {
        return serverError(res, e);
    }
};

export { login, register, getUserHistory, addToHistory };