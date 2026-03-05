import Header from "../component/Header";
import { mongooseConnect } from "../lib/mongoose";
import Category from "../models/Category";
import Product from "../models/product";
import CategoriesView from "../component/CategoriesView";

function buildTree(categories, countById) {
  const byParent = new Map();
  for (const c of categories) {
    const parentId = c.parentCategory?._id?.toString?.() || null;
    if (!byParent.has(parentId)) byParent.set(parentId, []);
    byParent.get(parentId).push(c);
  }
  for (const [, list] of byParent.entries()) {
    list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }

  const buildNode = (c) => {
    const id = c._id.toString();
    const children = (byParent.get(id) || []).map(buildNode);
    return {
      _id: id,
      name: c.name,
      productCount: countById.get(id) || 0,
      children,
    };
  };

  return (byParent.get(null) || []).map(buildNode);
}

export default async function CategoriesPage() {
  await mongooseConnect();

  const [categories, counts] = await Promise.all([
    Category.find().populate("parentCategory"),
    Product.aggregate([
      { $match: { category: { $exists: true, $ne: null } } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]),
  ]);

  const countById = new Map(
    (counts || []).map((c) => [c._id.toString(), c.count]),
  );
  const tree = buildTree(categories, countById);

  return (
    <>
      <Header />
      <CategoriesView tree={tree} />
    </>
  );
}

