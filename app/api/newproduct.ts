import type { LoaderFunctionArgs } from "react-router";
import { products } from "~/data/products";

export async function loader({ request }: LoaderFunctionArgs) {
  const data = products;
  if (data?.length !== 0) {
    const products = data?.map((product) => ({
      id: product.id,
      price: product.price,
      name: product.name,
      width: product.width,
      ram: product.ram,
      drive: product.isSSD ? "SSD" : "HDD",
      height: product.height,
      discount: product.discount,
      size: product.storage,
      rate: product.rate,
      src: product.files?.[0],
    }));
    return Response.json({
      message: products,
    });
  } else {
    return Response.json({
      message: [],
    });
  }
}
