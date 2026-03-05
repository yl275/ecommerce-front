"use client";
import Center from "./Center";
import ProductBox from "./ProductBox";
import ProductsGrid from "./ProductGrid";
import Title from "./Title";

export default function AllProducts({ products, title = "All Products" }) {
  return (
    <Center>
      <Title>{title}</Title>

      <ProductsGrid>
        {products &&
          products.map((product) => (
            <ProductBox key={product._id} product={product} />
          ))}
      </ProductsGrid>
    </Center>
  );
}
