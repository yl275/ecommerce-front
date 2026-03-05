import Header from "../component/Header";
import { mongooseConnect } from "../lib/mongoose";
import Product from "../models/product";
import AllProducts from "../component/AllProducts";
import Category from "../models/Category";

function getDescendantCategoryIds(categories, rootId) {
  const childrenByParent = new Map();
  for (const c of categories) {
    const parentId = c.parentCategory?.toString?.() || null;
    if (!childrenByParent.has(parentId)) childrenByParent.set(parentId, []);
    childrenByParent.get(parentId).push(c._id.toString());
  }

  const result = new Set([rootId]);
  const queue = [rootId];
  while (queue.length) {
    const current = queue.shift();
    const children = childrenByParent.get(current) || [];
    for (const childId of children) {
      if (!result.has(childId)) {
        result.add(childId);
        queue.push(childId);
      }
    }
  }
  return [...result];
}

export default async function ProductsPage({ searchParams }) {
  await mongooseConnect();

  const resolvedSearchParams = await searchParams;
  const categoryId = resolvedSearchParams?.category;
  let title = "All Products";

  const query = {};
  if (categoryId) {
    const [categoryDoc, allCategories] = await Promise.all([
      Category.findById(categoryId),
      Category.find({}, { _id: 1, parentCategory: 1 }),
    ]);

    if (categoryDoc) {
      title = `Category: ${categoryDoc.name}`;
    }

    const ids = getDescendantCategoryIds(allCategories, categoryId);
    query.category = { $in: ids };
  }

  const allProducts = await Product.find(query, null, { sort: { _id: -1 } });

  return (
    <>
      <Header />
      <AllProducts
        products={JSON.parse(JSON.stringify(allProducts))}
        title={title}
      />
    </>
  );
}
