import { getCategories } from "../db/queries.js";

const getCategoriesPage = async (req, res) => {
  try {
    const categories = await getCategories();
    res.render("categories-page", { categories });
  } catch (err) {
    console.log(err);
  }
};

export { getCategoriesPage };
