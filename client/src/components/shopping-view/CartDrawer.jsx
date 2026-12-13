import Drawer from "@mui/material/Drawer";
import CloseIcon from "@mui/icons-material/Close";
import CartItemContent from "./CartItemContent";
import { useNavigate } from "react-router";

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

const FREE_SHIPPING_THRESHOLD = 1999;

const CartDrawer = ({ cartItems, open, toggleDrawer }) => {
  const navigate = useNavigate();

  const subtotal =
    cartItems?.items?.reduce(
      (total, item) => total + item.salePrice * item.quantity,
      0
    ) || 0;

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const total = subtotal + shipping;
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  const handleCheckout = () => {
    toggleDrawer(false)();
    navigate("/shop/checkout");
  };

  const handleContinueShopping = (event) => {
    toggleDrawer(false)(event);
    navigate("/shop/listing");
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={toggleDrawer(false)}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 420 },
          bgcolor: "#fbf8f3",
          backgroundImage: "none",
          borderLeft: "1px solid #e4ddd1",
        },
      }}
    >
      <div className="flex h-full flex-col bg-paper">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-stone">
              The house edit
            </p>
            <h2 className="mt-1 font-display text-2xl leading-none text-ink">
              Your bag
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleDrawer(false)}
            aria-label="Close cart"
            className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </button>
        </div>

        <div className="lux-scroll flex-1 overflow-y-auto px-6">
          {cartItems?.items?.length > 0 ? (
            cartItems.items.map((item) => (
              <CartItemContent key={item.productId} item={item} />
            ))
          ) : (
            <div className="flex h-full flex-col items-center justify-center py-24 text-center">
              <p className="font-display text-2xl text-ink">
                Your bag is empty.
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-stone">
                Add a piece you love and it will appear here, ready when you
                are.
              </p>
              <button
                type="button"
                onClick={handleContinueShopping}
                className="mt-8 border border-ink px-8 py-3 text-[9px] uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:bg-ink hover:text-ivory"
              >
                Explore the collection
              </button>
            </div>
          )}
        </div>

        {cartItems?.items?.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            {amountToFreeShipping > 0 ? (
              <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-stone">
                Add ₹{formatPrice(amountToFreeShipping)} for complimentary
                shipping
              </p>
            ) : (
              <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-champagne">
                Complimentary shipping applied
              </p>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex items-baseline justify-between">
                <span className="text-stone">Subtotal</span>
                <span className="text-ink">₹{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-stone">Shipping</span>
                <span className="text-ink">
                  {shipping === 0
                    ? "Complimentary"
                    : `₹${formatPrice(shipping)}`}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-stone">
                Total
              </span>
              <span className="font-display text-2xl leading-none text-ink">
                ₹{formatPrice(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-5 w-full border border-ink bg-ink py-4 text-[10px] uppercase tracking-[0.28em] text-ivory transition-colors duration-300 hover:bg-ink-soft"
            >
              Proceed to checkout
            </button>
            <button
              type="button"
              onClick={toggleDrawer(false)}
              className="mt-2 w-full py-3 text-[9px] uppercase tracking-[0.25em] text-stone transition-colors duration-300 hover:text-ink"
            >
              Continue browsing
            </button>
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default CartDrawer;
