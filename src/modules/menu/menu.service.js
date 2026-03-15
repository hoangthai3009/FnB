import MenuItem from "./menuItem.model.js";
import MenuCategory from "./menuCategory.model.js";
import Brand from "../brand/brand.model.js";

// CATEGORY

export const createCategory = async ({ name, brandId }) => {
  const brand = await Brand.findById(brandId);
  if (!brand) {
    const err = new Error("Brand not found");
    err.statusCode = 404;
    throw err;
  }

  const existing = await MenuCategory.findOne({ name, brandId });
  if (existing) {
    const err = new Error("Category already exists");
    err.statusCode = 400;
    throw err;
  }

  const category = await MenuCategory.create({
    name,
    brandId,
  });

  return category;
};

export const getCategoriesByBrand = async (brandId) => {
  return MenuCategory.find({ brandId }).lean().sort({ createdAt: -1 });
};

export const getCategoryById = async (categoryId) => {
  const category = await MenuCategory.findById(categoryId).lean();
  if (!category) {
    const err = new Error("Category not found");
    err.statusCode = 404;
    throw err;
  }

  return category;
};

export const updateCategory = async (categoryId, data) => {
  const category = await MenuCategory.findByIdAndUpdate(categoryId, data, { new: true });
  if (!category) {
    const err = new Error("Category not found");
    err.statusCode = 404;
    throw err;
  }

  return category;
};

export const deleteCategory = async (categoryId) => {
  const category = await MenuCategory.findById(categoryId);
  if (!category) {
    const err = new Error("Category not found");
    err.statusCode = 404;
    throw err;
  }

  const itemExists = await MenuItem.exists({ categoryId });
  if (itemExists) {
    const err = new Error("Category has menu items, can't delete");
    err.statusCode = 400;
    throw err;
  }

  await category.deleteOne();

  return { message: "Category deleted successfully" };
};

// MENU ITEM

export const createMenuItem = async ({ name, price, description, image, categoryId }) => {
  const category = await MenuCategory.findById(categoryId).lean();
  if (!category) {
    const err = new Error("Category not found");
    err.statusCode = 404;
    throw err;
  }

  const existingItem = await MenuItem.findOne({
    name,
    categoryId,
  });
  if (existingItem) {
    const err = new Error("Menu item already exists");
    err.statusCode = 400;
    throw err;
  }

  const menuItem = await MenuItem.create({
    name,
    price,
    description,
    image,
    categoryId,
    brandId: category.brandId,
  });

  return menuItem;
};

export const getBrandMenu = async (brandId) => {
  const brand = await Brand.findById(brandId);
  if (!brand) {
    const err = new Error("Brand not found");
    err.statusCode = 404;
    throw err;
  }

  const categories = await MenuCategory.find({ brandId }).lean().sort({ createdAt: 1 });

  const categoryIds = categories.map((c) => c._id);

  const menuItems = await MenuItem.find({ categoryId: { $in: categoryIds } }).lean();

  const result = categories.map((category) => ({
    ...category,
    menuItems: menuItems.filter((item) => item.categoryId.toString() === category._id.toString()),
  }));

  return result;
};

export const getMenuItemByCategory = async (categoryId) => {
  return MenuItem.find({ categoryId }).lean().sort({ createdAt: -1 });
};

export const getMenuItemById = async (menuItemId) => {
  const menuItem = await MenuItem.findById(menuItemId).lean();
  if (!menuItem) {
    const err = new Error("Menu Item not found");
    err.statusCode = 404;
    throw err;
  }

  return menuItem;
};

export const updateMenuItem = async (menuItemId, data) => {
  const menuItem = await MenuItem.findByIdAndUpdate(menuItemId, data, { new: true });
  if (!menuItem) {
    const err = new Error("Menu Item not found");
    err.statusCode = 404;
    throw err;
  }

  return menuItem;
};

export const deleteMenuItem = async (menuItemId) => {
  const menuItem = await MenuItem.findByIdAndDelete(menuItemId);
  if (!menuItem) {
    const err = new Error("Menu Item not found");
    err.statusCode = 404;
    throw err;
  }

  return { message: "Menu Item deleted successfully" };
};
