export const tenantProtect = (req, res, next) => {
  if (!req.user) {
    req.tenantFilter = {};
    return next();
  }

  if (req.user.role === "SUPER_ADMIN") {
    req.tenantFilter = {};
    return next();
  }

  req.tenantFilter = { brandId: req.user.brandId };
  next();
};

export const checkBrandAccess = (req, res, next) => {
  if (req.user.role === "SUPER_ADMIN") return next();

  if (req.user.brandId !== req.params.brandId) {
    return res.status(403).json({
      message: "Brand access denied",
    });
  }

  next();
};
