import { useState, useEffect } from "react";
import { useTransaction } from "../../../context/TransactionContext";
import { useFetchMerchantProducts } from "../../../hooks/useMerchants";
import { Merchant } from "../../../types/merchant";

const ProductModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { cart, setCart } = useTransaction();
  const [merchant, setMerchant] = useState<Merchant | null>(null);

  // Ambil data merchant dari localStorage
  useEffect(() => {
    const cachedMerchant = localStorage.getItem('merchantData');
    if (cachedMerchant) {
      try {
        const merchantData = JSON.parse(cachedMerchant);
        setMerchant(merchantData);
      } catch (error) {
        console.error('Error parsing merchant data:', error);
      }
    }
  }, []);

  // Fetch merchant products
  const { data: merchantProductsResponse, isLoading: loadingProducts } = useFetchMerchantProducts(
    merchant?.id || 0
  );

  const [selectedProducts, setSelectedProducts] = useState<{
    [key: number]: number;
  }>({});

  if (!isOpen) return null;

  const updateQuantity = (productId: number, delta: number) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleAddToCart = () => {
    const updatedCart = [...cart];

    Object.entries(selectedProducts).forEach(([productId, quantity]) => {
      const mp = merchantProductsResponse?.data?.merchant_products.find((mp) => mp.product_id === Number(productId));

      if (mp) {
        const existing = updatedCart.find((item) => item.id === mp.product_id);

        const sub_total = mp.product_price * quantity;

        if (existing) {
          existing.quantity += quantity;
          existing.sub_total = existing.price * existing.quantity;
        } else {
          updatedCart.push({
            id: mp.product_id,
            name: mp.product_name,
            category: mp.product_category,
            price: mp.product_price,
            thumbnail: mp.product_photo,
            quantity,
            sub_total,
          });
        }
      }
    });

    setCart(updatedCart);
    onClose();
  };


  return (
    <div
      id="Assign-Products-Modal"
      className="modal flex flex-1 items-center justify-center h-full fixed top w-full py-10"
    >
      <div
        data-close-modal=""
        className="backdrop absolute w-full h-full bg-[#292D32B2]"
      />
      <div className="relative flex flex-col flex-1 w-full max-w-[1200px] h-full max-h-[752px] shrink-0 rounded-3xl p-[18px] gap-5 bg-white">
        <div className="modal-header flex items-center justify-between">
          <p className="font-semibold text-xl">Assign Products</p>
          <button
            onClick={onClose}
            className="flex size-14 rounded-full items-center justify-center bg-monday-gray-background"
          >
            <img
              src="/assets/images/icons/close-circle-black.svg"
              className="size-6"
              alt="icon"
            />
          </button>
        </div>
        <div className="modal-content flex flex-1 overflow-y-auto overscroll-contain hide-scrollbar">
          <div className="flex flex-col gap-5 w-full">
            {loadingProducts ? (
              <p className="text-gray-500 text-center py-8">Loading products...</p>
            ) : merchantProductsResponse?.data?.merchant_products && merchantProductsResponse.data.merchant_products.length > 0 ? (
              merchantProductsResponse.data.merchant_products.map((product) => {
                const quantity = selectedProducts[product.product_id] || 1;
                const subTotal = quantity * product.product_price;

                return (
                <div key={product.product_id}
                  id={`product-${product.product_id}`}
                  className="card-assign flex flex-col rounded-3xl border border-monday-border p-4 gap-5"
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-3 w-[270px] shrink-0">
                      <div className="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden">
                        <img
                          src={product.product_photo}
                          className="size-full object-contain"
                          alt="icon"
                        />
                      </div>
                      <div className="flex flex-col gap-2 flex-1">
                        <p className="font-semibold text-xl w-[172px] truncate">
                          {product.product_name}
                        </p>
                        <p className="price font-semibold text-xl text-monday-blue">
                          Rp {product.product_price.toLocaleString('id')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-[6px] w-[154px] shrink-0">
                      <img
                        src={product.product_category_photo}
                        className="size-6 flex shrink-0"
                        alt="icon"
                      />
                      <p className="font-semibold text-lg text-nowrap w-[124px] truncate">
                        {product.product_category}
                      </p>
                    </div>
                    <div className="flex items-center gap-[6px] w-[154px] shrink-0">
                      <img
                        src="/assets/images/icons/box-black.svg"
                        className="size-6 flex shrink-0"
                        alt="icon"
                      />
                      <p className="stock font-semibold text-lg text-nowrap w-[124px] truncate">
                      {product.stock} Stock
                      </p>
                    </div>
                    <div className="flex items-center rounded-2xl p-4 gap-3 bg-monday-blue/10 text-monday-blue">
                      <button onClick={() => updateQuantity(product.product_id, -1)} type="button" className="minus flex size-6 shrink-0">
                        <img
                          src="/assets/images/icons/minus-square-blue.svg"
                          className="size-6"
                          alt="icon"
                        />
                      </button>
                      <p className="amount min-w-12 font-medium text-[22px] text-center">
                      {selectedProducts[product.product_id] || 1}
                      </p>
                      <button onClick={() => updateQuantity(product.product_id, 1)} type="button" className="plus flex size-6 shrink-0">
                        <img
                          src="/assets/images/icons/add-square-blue-fill.svg"
                          className="size-6"
                          alt="icon"
                        />
                      </button>
                    </div>
                  </div>
                  <hr className="border-monday-border" />
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-1 font-semibold text-monday-gray">
                      <img
                        src="/assets/images/icons/money-grey.svg"
                        className="size-6 flex shrink-0"
                        alt="icon"
                      />
                      Subtotal:
                    </p>
                    <p className="subtotal font-semibold text-xl text-monday-blue">
                      Rp {subTotal.toLocaleString('id')}
                    </p>
                  </div>
                </div>
                );
              })
            ) : (
              <div
                id="Empty-State"
                className="flex flex-col flex-1 items-center justify-center rounded-[20px] border-dashed border-2 border-monday-gray gap-6"
              >
                <img
                  src="/assets/images/icons/document-text-grey.svg"
                  className="size-[52px]"
                  alt="icon"
                />
                <p className="font-semibold text-monday-gray">
                  Oops, it looks like there's no data yet.
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-end gap-4"> 

          <button onClick={onClose} className="btn btn-red font-semibold">
            Cancel
          </button>
          <button onClick={handleAddToCart} type="submit" className="btn btn-primary font-semibold">
            Add to Cart
          </button>
        </div>
      </div>

    </div>
  );
};

export default ProductModal;
