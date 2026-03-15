import * as authService from "./auth.service.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { accessToken, refreshToken } = await authService.login(email, password);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      sameSite: "lax",
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
    });

    res.json({ message: "Login success" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    const result = await authService.logout(req.user.userId);

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const me = async (req, res) => {
  try {
    const user = await authService.getMe(req.user.userId);

    res.json(user);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;

    const tokens = await authService.refresh(refreshToken);

    res.cookie("accessToken", tokens.accessToken, {
      httpOnly: true,
      sameSite: "lax",
    });

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      sameSite: "lax",
    });

    res.json({ message: "Token refreshed" });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

export const acceptInvite = async (req, res) => {
  try {
    const { token, password } = req.body;

    const result = await authService.acceptInvite(token, password);

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;

    const result = await authService.changePassword(
      req.user.userId,
      oldPassword,
      newPassword,
      confirmPassword,
    );

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
