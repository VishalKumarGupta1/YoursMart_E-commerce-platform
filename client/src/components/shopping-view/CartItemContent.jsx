import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCartItems,
  updateCartQuantity,
} from "../../store/shop/cart-slice";

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

const CartItemContent = ({ item }) => {
  const totalPrice = item.salePrice * item.quantity;
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.shopCart);
  const { productList } = useSelector((state) => state.shopProducts);

  const handleDeleteCartItem = (id) => {
    dispatch(deleteCartItems({ userId: user._id, productId: id })).then(
      (res) => {
        if (res?.payload?.success) {
          toast.success(res?.payload?.message);
        } else {
          toast.error(res?.payload?.message);
        }
      }
    );
  };

  const handleUpdateQuantity = (item, type) => {
    if (type === "plus") {
      const getCartItems = cartItems?.items || [];

      if (getCartItems.length) {
        const indexOfCurrentCart = getCartItems.findIndex(
          (data) => data.productId === item?.productId
        );
        const getCurrentProductIndex =
          productList?.findIndex(
            (product) => product._id === item?.productId
          ) ?? -1;
        const getTotalStock =
          getCurrentProductIndex > -1
            ? productList[getCurrentProductIndex]?.totalStock
            : null;

        if (indexOfCurrentCart > -1) {
          const getQuantity = getCartItems[indexOfCurrentCart].quantity;
          if (getTotalStock != null && getQuantity + 1 > getTotalStock) {
            toast.error(`Only ${getTotalStock} available for this product`);
            return;
          }
        }
      }
    }
    dispatch(
      updateCartQuantity({
        userId: user?._id,
        productId: item?.productId,
        quantity: type === "plus" ? item?.quantity + 1 : item?.quantity - 1,
      })
    ).then((res) => {
      if (res?.payload?.success) {
        toast.success(res?.payload?.message);
      } else {
        toast.error(res?.payload?.message);
      }
    });
  };

  return (
    <div className="flex gap-4 border-b border-line py-5 last:border-b-0">
      <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#efe9df]">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-[0.2em] text-stone">
              YoursMart
            </p>
            <h3 className="mt-1 line-clamp-2 font-display text-[15px] leading-snug text-ink">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => handleDeleteCartItem(item.productId)}
            aria-label={`Remove ${item.title}`}
            className="shrink-0 text-stone transition-colors duration-300 hover:text-burgundy"
          >
            <DeleteIcon sx={{ fontSize: 16 }} />
          </button>
        </div>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm text-ink">₹{formatPrice(item.salePrice)}</span>
          {Number(item.price) > Number(item.salePrice) && (
            <span className="text-[11px] text-stone line-through">
              ₹{formatPrice(item.price)}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center border border-line">
            <button
              type="button"
              onClick={() => handleUpdateQuantity(item, "minus")}
              disabled={item.quantity === 1}
              aria-label="Decrease quantity"
              className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:text-stone/40 disabled:hover:bg-transparent"
            >
              <RemoveIcon sx={{ fontSize: 14 }} />
            </button>
            <span className="flex h-8 w-9 items-center justify-center border-x border-line text-xs text-ink">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => handleUpdateQuantity(item, "plus")}
              aria-label="Increase quantity"
              className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-ivory"
            >
              <AddIcon sx={{ fontSize: 14 }} />
            </button>
          </div>
          <span className="text-sm text-ink">₹{formatPrice(totalPrice)}</span>
        </div>
      </div>
    </div>
  );
};

export default CartItemContent;
