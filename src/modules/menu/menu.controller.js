import * as menuService from "./menu.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

// CATEGORY

export const createCategory = asyncHandler(async (req, res) => {
  const category = await menuService.createCategory(req.body);

  res.status(201).json({
    success: true,
    message: "Category created successfully",
    data: category,
  });
});

export const getCategoriesByBrand = asyncHandler(async (req, res) => {
  const categories = await menuService.getCategoriesByBrand(req.params.brandId);

  res.status(200).json({
    success: true,
    message: "Categories retrieved successfully",
    data: categories,
  });
});

export const getCategoryById = asyncHandler(async (req, res) => {
  const category = await menuService.getCategoryById(req.params.categoryId);

  res.status(200).json({
    success: true,
    message: "Category retrieved successfully",
    data: category,
  });
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await menuService.updateCategory(req.params.categoryId, req.body);

  res.status(200).json({
    success: true,
    message: "Category updated successfully",
    data: category,
  });
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const result = await menuService.deleteCategory(req.params.categoryId);

  res.status(200).json({
    success: true,
    message: result.message,
    data: null,
  });
});

// MENU ITEM

export const createMenuItem = asyncHandler(async (req, res) => {
  const menuItem = await menuService.createMenuItem(req.body);

  res.status(201).json({
    success: true,
    message: "Menu item created successfully",
    data: menuItem,
  });
});

export const getBrandMenu = asyncHandler(async (req, res) => {
  const menu = await menuService.getBrandMenu(req.params.brandId);

  res.status(200).json({
    success: true,
    message: "Brand menu retrieved successfully",
    data: menu,
  });
});

export const getMenuItemByCategory = asyncHandler(async (req, res) => {
  const menuItem = await menuService.getMenuItemByCategory(req.params.categoryId);

  res.status(200).json({
    success: true,
    message: "Menu item retrieved successfully",
    data: menuItem,
  });
});

export const getMenuItemById = asyncHandler(async (req, res) => {
  const menuItem = await menuService.getMenuItemById(req.params.menuItemId);

  res.status(200).json({
    success: true,
    message: "Menu item retrieved successfully",
    data: menuItem,
  });
});

export const updateMenuItem = asyncHandler(async (req, res) => {
  const menuItem = await menuService.updateMenuItem(req.params.menuItemId, req.body);

  res.status(200).json({
    success: true,
    message: "Menu item updated successfully",
    data: menuItem,
  });
});
export const deleteMenuItem = asyncHandler(async (req, res) => {
  const result = await menuService.deleteMenuItem(req.params.menuItemId);

  res.status(200).json({
    success: true,
    message: result.message,
    data: null,
  });
});
