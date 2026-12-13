import { useState } from "react";
import accImg from "../../../public/Assests/accountpage.png";
import Address from "../../components/shopping-view/Address";
import { useDispatch, useSelector } from "react-redux";
import CartItemContent from "../../components/shopping-view/CartItemContent";
import { createNewOrder } from "../../store/shop/order-slice";
import { toast } from "react-toastify";

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

const Checkout = () => {
  const { cartItems } = useSelector((state) => state.shopCart);
  const subtotal =
    cartItems?.items?.reduce(
      (total, item) => total + item.salePrice * item.quantity,
      0
    ) || 0;
  const shipping = 0;
  const total = subtotal + shipping;
  const { user } = useSelector((state) => state.auth);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const dispatch = useDispatch();
  const [isPaymentStart, setisPaymentStart] = useState(false);

  const { approvalURL } = useSelector((state) => state.shopOrder);

  const handleCheckout = () => {
    if (currentSelectedAddress == null) {
      toast.error("select address card to proceed checkout ");
      return;
    }
    if (cartItems.items.length == 0) {
      toast.error("add productto cart then proceed checkout ");
      return;
    }
    const orderData = {
      userId: user._id,
      cartId: cartItems?._id,
      cartItems: cartItems?.items?.map((item) => ({
        productId: item.productId,
        title: item.title,
        image: item.image,
        price: item.salePrice,
        quantity: item.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        phone: currentSelectedAddress?.phone,
        pincode: currentSelectedAddress?.pincode,
        notes: currentSelectedAddress?.notes,
      },
      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "pending",
      totalAmount: total,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: "",
      payerId: "",
    };

    dispatch(createNewOrder(orderData)).then((res) => {
      if (res?.payload?.success) {
        setisPaymentStart(true);
        toast.success(res?.payload?.message);
      } else {
        setisPaymentStart(false);
        toast.error(res?.payload?.message);
      }
    });
  };

  if (approvalURL) {
    window.location.href = approvalURL;
  }

  return (
    <div className="flex flex-col">
      <div className="relative h-[220px] w-full overflow-hidden bg-ivory">
        <img
          src={accImg}
          alt="Checkout"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[9px] uppercase tracking-[0.35em] text-ivory/80">
            Secure checkout
          </p>
          <h1 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">
            Complete your order
          </h1>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-[1fr_380px] lg:items-start">
        <section>
          <p className="text-[9px] uppercase tracking-[0.3em] text-stone">
            Step 01
          </p>
          <h2 className="mt-2 font-display text-2xl text-ink">
            Delivery address
          </h2>
          <p className="mt-1 text-sm text-stone">
            Select a saved address for this order.
          </p>
          <div className="mt-5">
            <Address
              isCheckout={true}
              setCurrentSelectedAddress={setCurrentSelectedAddress}
              currentSelectedAddress={currentSelectedAddress}
            />
          </div>
        </section>

        <aside className="h-fit border border-line bg-paper p-6 lg:sticky lg:top-28">
          <p className="text-[9px] uppercase tracking-[0.3em] text-stone">
            Order summary
          </p>
          <h2 className="mt-2 font-display text-2xl text-ink">
            Your selection
          </h2>

          <div className="lux-scroll mt-2 max-h-[340px] overflow-y-auto">
            {cartItems?.items?.length ? (
              cartItems.items.map((item) => (
                <CartItemContent key={item.productId} item={item} />
              ))
            ) : (
              <p className="py-8 text-center text-sm text-stone">
                Your bag is empty.
              </p>
            )}
          </div>

          <div className="space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex items-baseline justify-between">
              <span className="text-stone">Subtotal</span>
              <span className="text-ink">₹{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-stone">Shipping</span>
              <span className="text-ink">
                {shipping === 0 ? "Complimentary" : `₹${formatPrice(shipping)}`}
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4">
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
            disabled={!cartItems?.items?.length || !currentSelectedAddress}
            className="mt-5 w-full border border-ink bg-ink py-4 text-[10px] uppercase tracking-[0.28em] text-ivory transition-colors duration-300 hover:bg-ink-soft disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-stone"
          >
            Pay with PayPal
          </button>
          <p className="mt-3 text-center text-[10px] uppercase tracking-[0.18em] text-stone">
            {isPaymentStart ? "Redirecting to PayPal" : "Secure payment via PayPal"}
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
