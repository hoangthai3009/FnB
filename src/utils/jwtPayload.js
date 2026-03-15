export const buildPayload = (user) => {
  return {
    userId: user._id,
    role: user.role,
    brandId: user.brandId,
    branchId: user.branchId,
    tokenVersion: user.tokenVersion,
  };
};
