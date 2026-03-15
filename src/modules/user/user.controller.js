import * as userService from "./user.service.js";

export const createUser = async (req, res) => {
  try {
    const result = await userService.createUser({
      ...req.body,
      brandId: req.user.brandId,
    });

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
