import { Router } from "express";
import multer from "multer";
import {
  validateProductForm,
  validateProductSearch,
  validateProductEdit,
  validateAdminPassword,
  validateId,
} from "../validators/productValidator.js";
import { renderIndex } from "../controllers/indexController.js";
import { getCategoriesPage } from "../controllers/categoriesContoller.js";
import {
  getProductsPage,
  getProductPage,
  getFormPage,
  createProductPost,
  searchProducts,
  showProductsByCategory,
  deleteProduct,
  getEditpage,
  updateProduct,
} from "../controllers/productsContoller.js";
import { errorHandler } from "../middlewares/errorHandler.js";
import { verifyAdminPassword } from "../middlewares/verifyAdminPassword.js";
import { notFoundPage } from "../middlewares/notFoundPage.js";

const inventoryRouter = Router();
const upload = multer({
  storage: multer.memoryStorage(),
});
const handleUpload = upload.single("prodImage");

inventoryRouter.get("/", renderIndex);
inventoryRouter.get("/categories", getCategoriesPage);
inventoryRouter.get("/products", getProductsPage);
inventoryRouter.get("/products/create", getFormPage);
inventoryRouter.post(
  "/products/create",
  handleUpload,
  validateProductForm,
  createProductPost,
);
inventoryRouter.get("/products/search", validateProductSearch, searchProducts);
inventoryRouter.get("/products/category", showProductsByCategory);
inventoryRouter.delete(
  "/products/:id/delete",
  validateId,
  validateAdminPassword,
  verifyAdminPassword,
  deleteProduct,
);
inventoryRouter.get("/products/:id/edit", validateId, getEditpage);
inventoryRouter.patch(
  "/products/:id/update",
  validateId,
  validateProductEdit,
  verifyAdminPassword,
  updateProduct,
);
inventoryRouter.get("/products/:id", validateId, getProductPage);
inventoryRouter.use(notFoundPage);
inventoryRouter.use(errorHandler);

export { inventoryRouter };

// style css
// supports mobile
// for mini message board
// test prod
// complete recap
// NODE DEBUGGING !!!!!!!!

// edit page done
// search page done
// 404 page done
// error page
