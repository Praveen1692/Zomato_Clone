import exprss from "express";
import { loginUser, addUserRole, myProfile, totalUser } from "../controllers/auth.js";
import { isAuth } from "../middlewares/isAuth.js";

const router = exprss.Router();

router.post("/login", loginUser);

router.put("add/role", isAuth, addUserRole);

router.get("/me", isAuth, myProfile);

router.get("/total-user", totalUser);


// 58:29


export default router;