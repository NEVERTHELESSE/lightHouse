import { useState } from "react";
import { FaX } from "react-icons/fa6";
import userCounterStore from "~/stores/userCart";
import type { productType, showCartT } from "~/types/productType";
import ContinueShopping from "./ContinueShopping";
import { Link } from "react-router";
import { calculateTotal } from "~/functions/calculateTotal";
import { useQuery } from "@tanstack/react-query";
import { api } from "~/api/api";
import Price from "~/components/Price";
import { supabase } from "~/lib/subase";

export default function ShowCart() {
  const hideCart = userCounterStore((state: any) => state.hideCart);
  const active = userCounterStore((state: any) => state.cart);
  const products = userCounterStore((state: any) => state.products);
  const user = userCounterStore((state: any) => state.user);
  const [totalAmount, setTotalAmount] = useState(0);
  const [update, setUpdate] = useState("allCarts");
  const { data, error, isPending } = useQuery({
    queryKey: [update],
    queryFn: async () => {
      const result = await api.post("loadcart", { id: user.id });
      setTotalAmount(calculateTotal(result.data.message.carts));
      return result.data.message.carts;
    },
  });

  async function removeProduct(id: number) {
    const removed = data.filter((r: any) => r.id !== id);
    console.log(removed);
    const result = await supabase
      .from("users")
      .update({ carts: removed })
      .eq("id", user.id)
      .select("*");
    setUpdate("all");
    console.log(result);
  }

  return (
    <>
      <section
        className="fixed flex items-end justify-end sm:p-0  w-screen duration-200 ease-in  h-screen z-100 "
        style={{
          // display: active ? "flex" : "none",
          left: active ? "0" : "100%",
        }}
      >
        <div
          className="h-full hidden sm:flex w-[70%] bg-[#38383888]"
          onClick={hideCart}
        ></div>
        <div className="h-full  bg-white duration-1000 flex flex-col justify-between  w-full sm:w-[30%]">
          <div>
            <div className="flex items-center p-6 justify-between shadow">
              <div>
                <h1 className="text-2xl font-bold">Shopping Cart</h1>
                {!isPending && data !== 0 && (
                  <span className="font-bold text-2xl">
                    {data.length} Items in Cart
                  </span>
                )}
              </div>
              <button
                className="hover:bg-red-500 duration-200 rounded-full p-2"
                onClick={hideCart}
              >
                <FaX />
              </button>
            </div>
            {!user.id ? (
              <>
                {products.length == 0 ? (
                  <ContinueShopping />
                ) : (
                  <div className="h-[60vh] sm:h-[70vh] overflow-y-scroll ">
                    {products.map((list: showCartT, index: number) => (
                      <div key={index} className="shadow">
                        <div className="flex px-2 py-3   ">
                          <img
                            src={list.src}
                            className="size-30 object-cover"
                            alt=""
                          />
                          <div className="flex justify-between w-full pr-6 items-center">
                            <div className="ml-4  flex flex-col justify-around">
                              <h3 className="one w-70 ">{list.name}</h3>
                              <h3 className="my-3">
                                ₦ {list.price.toLocaleString()}
                              </h3>
                              <div className="flex items-center">
                                <button className="border py-1 px-3  rounded-lg">
                                  -
                                </button>
                                <p className="mx-3">{list.quantity}</p>
                                <button
                                  className="border py-1 px-3 hover:bg-secondary duration-200 bg-primary  rounded-lg
                              "
                                  onClick={() =>
                                    (list.quantity = list.quantity + 1)
                                  }
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <div className="flex justify-end flex-col items-end">
                              <FaX />
                              <p className="my-4">
                                {" "}
                                ₦ {list.price.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                {error ? (
                  <ContinueShopping />
                ) : (
                  <>
                    {isPending ? (
                      "loading"
                    ) : (
                      <div className="h-[60vh] sm:h-[70vh] overflow-y-scroll ">
                        {!data ? (
                          <ContinueShopping />
                        ) : (
                          <>
                            {data.map((list: showCartT, index: number) => (
                              <div key={index} className="shadow">
                                <div className="flex px-2 py-3   ">
                                  <img
                                    src={list.src}
                                    className="size-30 object-cover"
                                    alt=""
                                  />
                                  <div className="flex justify-between w-full pr-6 items-center">
                                    <div className="ml-4  flex flex-col justify-around">
                                      <h3 className="one w-70 ">{list.name}</h3>
                                      <h3 className="my-3">
                                        {/* ₦ {list.price.toLocaleString()} */}
                                      </h3>
                                      <div className="flex items-center">
                                        <button className="border py-1 px-3  rounded-lg">
                                          -
                                        </button>
                                        <p className="mx-3">{list.quantity}</p>
                                        <button
                                          className="border py-1 px-3 hover:bg-secondary duration-200 bg-primary  rounded-lg
                              "
                                          onClick={() =>
                                            (list.quantity = list.quantity + 1)
                                          }
                                        >
                                          +
                                        </button>
                                      </div>
                                    </div>

                                    <div className="flex justify-end flex-col items-end">
                                      <button
                                        className="bg-red-600 text-white rounded-full p-1 hover:bg-red-500"
                                        onClick={() => removeProduct(list.id)}
                                      >
                                        <FaX />
                                      </button>
                                      <p className="my-4">
                                        {" "}
                                        ₦ {list.price.toLocaleString()}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </>
                        )}
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>
          {!isPending && data !== 0 && (
            <div className="flex flex-col justify-between p-6 text-2xl">
              <div className="flex w-full my-2 justify-between">
                <h4>Sub Total:</h4>

                {totalAmount == 0 ? (
                  "calculating..."
                ) : (
                  <Price productPrice={totalAmount} />
                )}
              </div>
              <Link
                to="/checkout"
                className="w-full text-center font-bold text-white mb-4 py-3 rounded-lg bg-primary"
                onClick={hideCart}
              >
                Checkout Now
              </Link>
            </div>
          )}
          hello
        </div>
      </section>
    </>
  );
}
