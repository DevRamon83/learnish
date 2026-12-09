import uuidTokenExpired from "../../helpers/controller/uuidTokenExpired.js";
import handleErrorResponse from "../../helpers/handleErrorResponse.js";
import createTokenConfigs from "../../helpers/token/createTokenConfigs.js";
import setTokenAndCookie from "../../helpers/token/setTokenAndCookie.js";
import { userModel } from "../../models/user.js";

const verifyUser = async (req, res) => {
  const log = false;
  try {
    const { token } = req.params;
    if (!token) {
      const error = "missing token";
      return handleErrorResponse(res, req, error, 400, log);
    }

    const user = await userModel.findOne({ confirmationToken: token });
    if (!user) {
      const error = "cannot find the user with the current token";
      return handleErrorResponse(res, req, error, 404, log);
    }

    const isTokenExpired = uuidTokenExpired(user, "createdAt");

    if (isTokenExpired) {
      const error = "expiredToken";
      await user.deleteOne();
      return handleErrorResponse(res, req, error, 400, true);
    }

    user.isVerified = true;
    user.confirmationToken = undefined;
    await user.save();

    const isATeacher = user.userType === "teacher";
    const userLang = isATeacher ? user.taughtLang : user.targetLang;

    const configData = {
      username: user.username,
      id: user._id,
      plan: user.plan,
      type: user.userType,
      targetLang: userLang ?? "us",
    };
    const { accessConfig, refreshConfig } = createTokenConfigs(configData);

    await setTokenAndCookie(res, accessConfig);

    await setTokenAndCookie(res, refreshConfig);

    const response = {
      error: false,
      username: user.username,
      id: user._id,
      type: user.userType,
      targetLang: user.targetLang ?? "us",
    };

    res.status(200).json(response);
  } catch (err) {
    console.error("Error in verifyUser:", err);
    return handleErrorResponse(res, req, err.message, 500, log);
  }
};

export default verifyUser;
