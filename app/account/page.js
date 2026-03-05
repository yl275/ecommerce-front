import Header from "../component/Header";
import Center from "../component/Center";
import Title from "../component/Title";
import Box from "../component/Box";
import ButtonLink from "../component/ButtonLink";

export default function AccountPage() {
  return (
    <>
      <Header />
      <Center>
        <Title>Account</Title>
        <Box>
          <h3 className="text-lg font-semibold mb-2">Welcome back</h3>
          <p className="text-gray-700 mb-4">
            This is a simple account overview page. In a real project you can
            show user profile, addresses, and order history here.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/cart" $primary>
              Go to cart
            </ButtonLink>
            <ButtonLink href="/products" $outline $primary>
              Browse products
            </ButtonLink>
          </div>
        </Box>
      </Center>
    </>
  );
}

