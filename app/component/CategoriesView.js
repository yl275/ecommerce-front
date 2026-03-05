"use client";

import Link from "next/link";
import styled from "styled-components";
import Center from "./Center";
import Title from "./Title";
import Box from "./Box";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 14px;
  @media screen and (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media screen and (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const CategoryCard = styled(Box)`
  padding: 18px;
`;

const CategoryTitleRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
`;

const CategoryName = styled(Link)`
  font-size: 1.1rem;
  font-weight: 700;
  color: #111;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const Count = styled.span`
  color: #666;
  font-size: 0.95rem;
  white-space: nowrap;
`;

const Children = styled.div`
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const ChildLink = styled(Link)`
  display: inline-block;
  padding: 6px 10px;
  border-radius: 999px;
  background: #f2f2f2;
  color: #333;
  font-size: 0.9rem;
  text-decoration: none;
  &:hover {
    background: #e9e9e9;
  }
`;

export default function CategoriesView({ tree }) {
  return (
    <Center>
      <Title>Categories</Title>
      <Grid>
        {(tree || []).map((node) => (
          <CategoryCard key={node._id}>
            <CategoryTitleRow>
              <CategoryName href={`/products?category=${node._id}`}>
                {node.name}
              </CategoryName>
              <Count>{node.productCount ?? 0} products</Count>
            </CategoryTitleRow>

            {(node.children || []).length > 0 && (
              <Children>
                {node.children.map((child) => (
                  <ChildLink
                    key={child._id}
                    href={`/products?category=${child._id}`}
                  >
                    {child.name}
                  </ChildLink>
                ))}
              </Children>
            )}
          </CategoryCard>
        ))}
      </Grid>
    </Center>
  );
}

