import React, { useState, useEffect } from "react";

interface QuantityModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: number;
    name: string;
    price: number;
    thumbnail: string;
    category: string;
  } | null;
  onConfirm: (quantity: number) => void;
}

const QuantityModal: React.FC<QuantityModalProps> = ({
  isOpen,
  onClose,
  product,
  onConfirm,
}) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
    }
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleConfirm = () => {
    if (quantity > 0) {
      onConfirm(quantity);
      onClose();
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="modal flex flex-1 items-center justify-center h-full fixed top-0 w-full z-50">
      <div
        onClick={onClose}
        className="absolute w-full h-full bg-[#292D32B2] cursor-pointer"
      />
      <div className="relative flex flex-col w-[90%] max-w-[500px] shrink-0 rounded-3xl p-[18px] gap-5 bg-white">
        <div className="modal-header flex items-center justify-between">
          <p className="font-semibold text-xl">Set Quantity</p>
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

        <div className="modal-content flex flex-col gap-5">
          {/* Product Info */}
          <div className="flex items-center gap-4 p-4 bg-monday-gray-background rounded-2xl">
            <div className="flex size-16 rounded-2xl overflow-hidden bg-white shrink-0">
              <img
                src={product.thumbnail}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <p className="font-semibold text-lg">{product.name}</p>
              <p className="text-monday-gray text-sm">{product.category}</p>
              <p className="font-semibold text-lg text-monday-lime-green">
                Rp {product.price.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Quantity Input */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-lg">Quantity</p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="flex size-12 rounded-full items-center justify-center bg-monday-gray-background hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={quantity <= 1}
              >
                <span className="text-xl font-bold text-gray-700">−</span>
              </button>
              
              <div className="flex items-center justify-center min-w-[80px]">
                <span className="font-bold text-2xl">{quantity}</span>
              </div>
              
              <button
                onClick={() => handleQuantityChange(1)}
                className="flex size-12 rounded-full items-center justify-center bg-monday-gray-background hover:bg-gray-200 transition-colors"
              >
                <span className="text-xl font-bold text-gray-700">+</span>
              </button>
            </div>
          </div>

          {/* Total Price */}
          <div className="flex items-center justify-between p-4 bg-monday-lime-green/10 rounded-2xl">
            <p className="font-semibold text-lg">Total Price:</p>
            <p className="font-bold text-xl text-monday-lime-green">
              Rp {(product.price * quantity).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="modal-footer flex items-center justify-end gap-4">
          <button
            onClick={onClose}
            className="btn btn-red font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="btn btn-primary font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuantityModal;
