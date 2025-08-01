"use client";
import { useBasketStore, useBasket } from "@/stores/basketStore";

export default function CheckoutSummary() {
  // const { items, totalPrice } = useBasketStore();
  // useBasketStore-un içində totalPrice yoxdur, ona görə useBasket istifadə edirik
  const { items, totalPrice } = useBasket();

  const safeTotal =
    typeof totalPrice === "number" && !isNaN(totalPrice) ? totalPrice : 0;
  const isEmpty = !items || items.length === 0;

  return (
    <>
      <div className="">
        <div className="bg-white rounded-xl p-10 shadow ">
          <div className="mb-4">
            {items && items.length > 0 ? (
              items.map((item) => (
                <div className="flex justify-between" key={item.id}>
                  <span>
                    {item.quantity} x {item?.title || item.product?.title}
                  </span>
                  <span>
                    {(
                      (item.price
                        ? parseFloat(item.price)
                        : parseFloat(item.product?.price || "0")) *
                      item.quantity
                    ).toFixed(2)}{" "}
                    AZN
                  </span>
                </div>
              ))
            ) : (
              <div className="text-gray-400 text-center">Səbətiniz boşdur</div>
            )}
          </div>
          <div className="flex flex-col gap-2 mb-2">
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Ümumi:</span>
              <span className="text-gray-600 font-medium">
                {isEmpty ? "--" : safeTotal.toFixed(2) + " AZN"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Çatdırılma:</span>
              <span className="text-gray-600">{isEmpty ? "--" : "Pulsuz"}</span>
            </div>
          </div>
          <hr className="my-4" />
          <div className="flex justify-between mt-4 text-lg font-bold">
            <span>Yekun məbləğ</span>
            <span>
              {isEmpty ? "Səbətiniz boşdur" : safeTotal.toFixed(2) + " AZN"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
