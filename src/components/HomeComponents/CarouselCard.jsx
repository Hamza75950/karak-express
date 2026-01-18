import { useContext, useState } from "react";
import { CartContext } from "../AppContext";
import toast from "react-hot-toast";
import Image from "next/image";
import CardTile from "./CardTile";

export default function CarouselCard(menuItem) {
  const { image, name, description, basePrice, sizes, extraIngredientsPrices } =
    menuItem;

  const [selectedSize, setSelectedSize] = useState(sizes?.[0] || null);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const { addToCart } = useContext(CartContext);

  function handleAddToCartButtonClick() {
    const hasOptions = sizes?.length > 0 || extraIngredientsPrices?.length > 0;
    if (hasOptions && !showPopup) {
      setShowPopup(true);
      return;
    }

    addToCart(menuItem, selectedSize, selectedExtras);
    setShowPopup(false);
    toast.success("Added to cart!");
  }

  function handleExtraThingClick(ev, extraThing) {
    const checked = ev.target.checked;
    setSelectedExtras((prev) =>
      checked
        ? [...prev, extraThing]
        : prev.filter((e) => e._id !== extraThing._id)
    );
  }

  let selectedPrice = basePrice;
  if (selectedSize) {
    selectedPrice += selectedSize.price;
  }
  if (selectedExtras?.length > 0) {
    selectedExtras.forEach((extra) => {
      selectedPrice += extra.price;
    });
  }

  return (
    <>
      {showPopup && (
        <div
          onClick={() => setShowPopup(false)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center"
        >
          <div
            onClick={(ev) => ev.stopPropagation()}
            className="my-8 bg-white p-4 rounded-lg max-w-md"
          >
            <div
              className="overflow-y-scroll p-4"
              style={{ maxHeight: "calc(100vh - 80px)" }}
            >
              <Image
                src={image}
                alt={name}
                width={300}
                height={200}
                className="mx-auto"
              />
              <h2 className="text-lg font-bold text-center mb-4">{name}</h2>
              <p className="text-center text-gray-500 text-sm mb-4">
                {description}
              </p>

              {sizes?.length > 0 && (
                <div className="py-4">
                  <h3 className="text-center text-gray-700 mb-2">
                    Pick your size
                  </h3>
                  {sizes.map((size) => (
                    <label
                      key={size._id}
                      className="flex items-center gap-2 p-4 border rounded-md mb-2"
                    >
                      <input
                        type="radio"
                        onChange={() => setSelectedSize(size)}
                        checked={selectedSize?.name === size.name}
                        name="size"
                      />
                      {size.name} Rs {basePrice + size.price}
                    </label>
                  ))}
                </div>
              )}

              {extraIngredientsPrices?.length > 0 && (
                <div className="py-4">
                  <h3 className="text-center text-gray-700 mb-2">
                    Any Extras?
                  </h3>
                  {extraIngredientsPrices.map((extraThing) => (
                    <label
                      key={extraThing._id}
                      className="flex items-center gap-2 p-4 border rounded-md mb-2"
                    >
                      <input
                        type="checkbox"
                        onChange={(ev) => handleExtraThingClick(ev, extraThing)}
                        checked={selectedExtras.some(
                          (e) => e._id === extraThing._id
                        )}
                      />
                      {extraThing.name} + Rs {extraThing.price}
                    </label>
                  ))}
                </div>
              )}

              <button
                onClick={handleAddToCartButtonClick}
                className="primary sticky bottom-2 w-full py-2"
                type="button"
              >
                Add to cart Rs {selectedPrice}
              </button>
              <button
                className="mt-4 w-full py-2 text-red-600"
                onClick={() => setShowPopup(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="py-4">
        <CardTile onAddToCart={handleAddToCartButtonClick} {...menuItem} />
      </div>
    </>
  );
}
