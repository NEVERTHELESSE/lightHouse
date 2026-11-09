import { useQuery } from "@tanstack/react-query";
import CartItems from "./CartItems";
import CheckOutForm from "./CheckOutForm";
import userCounterStore from "~/stores/userCart";
import { api } from "~/api/api";
import { calculateTotal } from "~/functions/calculateTotal";

export default function Checkout() {
  const products = userCounterStore((state: any) => state.products);

  const user = userCounterStore((state: any) => state.user);
  const { data, error, isPending } = useQuery({
    queryKey: ["allcarts"],
    queryFn: async () => {
      const result = await api.get("checkout");
      console.log(result.data.message[0].carts);
      // setTotalAmount(calculateTotal(result.data.message.carts));
      return result.data.message[0].carts;
    },
  });
  return (
    <main className="py-24 mt-5 flex flex-col justify-center items-center sm:h-screen px-10  ">
      <div className="sm:flex items-center justify-center">
        <CheckOutForm />
        {user.id ? "user" : "wow"}
        {!isPending ? (
          <CartItems products={user.id ? data : products} />
        ) : (
          <div className="w-full sm:w-125 p-6">
            <p className="text-3xl">
              No Product in your cart to check out, You can quickly create an
              account before start Shopping{" "}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
