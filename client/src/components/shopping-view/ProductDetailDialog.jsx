import { useEffect, useState } from "react";
import { Dialog, DialogContent, Divider, Rating } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { useDispatch, useSelector } from "react-redux";
import { addReview, getReview } from "../../store/shop/review-slice";
import { toast } from "react-toastify";

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

const ratingSx = {
  color: "#b9985a",
  "& .MuiRating-iconEmpty": { color: "#e4ddd1" },
};

const ProductDetailDialog = ({ open, onClose, product, onAddToCart }) => {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const dispatch = useDispatch();
  const { reviews } = useSelector((state) => state.shopReview);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (product?._id && open) {
      dispatch(getReview(product._id));
    }
  }, [dispatch, product?._id, open]);

  useEffect(() => {
    if (!open) {
      setRating(0);
      setReviewText("");
    }
  }, [open]);

  const handleAddReview = () => {
    if (!rating || !reviewText.trim() || !user?._id) return;

    dispatch(
      addReview({
        productId: product._id,
        userId: user._id,
        userName: user.name,
        reviewMessage: reviewText,
        reviewvalue: rating,
      })
    ).then((res) => {
      if (res?.payload?.success) {
        toast.success(res?.payload?.message);
        dispatch(getReview(product._id));
      } else {
        toast.error(res?.payload?.message);
      }
    });

    setRating(0);
    setReviewText("");
  };

  const isOutOfStock = (product?.totalStock ?? 0) === 0;
  const isOnSale =
    Number(product?.salePrice) > 0 &&
    Number(product?.salePrice) < Number(product?.price);
  const discountPercent =
    isOnSale && Number(product?.price) > 0
      ? Math.round(
          ((Number(product.price) - Number(product.salePrice)) /
            Number(product.price)) *
            100
        )
      : 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      PaperProps={{
        sx: {
          borderRadius: 0,
          bgcolor: "#fbf8f3",
          backgroundImage: "none",
          border: "1px solid #e4ddd1",
          maxHeight: "92vh",
          boxShadow: "0 40px 90px -50px rgba(20,18,16,0.6)",
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-line bg-paper/90 text-ink backdrop-blur transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <CloseIcon fontSize="small" />
          </button>

          <div className="grid md:grid-cols-2">
            <div className="border-b border-line bg-ivory p-6 md:border-b-0 md:border-r lg:p-10">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-champagne" />
                <span className="text-[10px] uppercase tracking-[0.32em] text-stone">
                  The house edit
                </span>
              </div>

              <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden bg-[#efe9df]">
                {product?.image && (
                  <img
                    src={product.image}
                    alt={product?.title || ""}
                    className="h-full w-full object-cover"
                  />
                )}
                {isOnSale && !isOutOfStock && (
                  <span className="absolute left-4 top-4 bg-burgundy px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-ivory">
                    {discountPercent}% off
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-stone">
                <span>Authenticity assured</span>
                <span>
                  SKU {String(product?._id || "").slice(-6).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="flex flex-col p-6 lg:p-10">
              <p className="text-[10px] uppercase tracking-[0.28em] text-stone">
                {product?.brand}
                {product?.category ? ` — ${product.category}` : ""}
              </p>

              <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                {product?.title}
              </h2>

              <div className="mt-4 flex items-center gap-2">
                <Rating
                  value={Number(product?.averageReview) || 0}
                  precision={0.5}
                  readOnly
                  size="small"
                  sx={ratingSx}
                />
                <span className="text-xs text-stone">
                  ({reviews?.length || 0} reviews)
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl text-ink">
                  ₹{formatPrice(product?.salePrice)}
                </span>
                {isOnSale && (
                  <span className="text-sm text-stone line-through">
                    ₹{formatPrice(product?.price)}
                  </span>
                )}
                {isOnSale && (
                  <span className="text-[10px] uppercase tracking-[0.2em] text-burgundy">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              <p className="mt-6 text-sm leading-relaxed text-stone">
                {product?.description}
              </p>

              <div className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                <div className="flex items-center justify-between gap-4 text-stone">
                  <span className="flex items-center gap-2">
                    <VerifiedUserIcon
                      sx={{ fontSize: 18 }}
                      className="text-champagne"
                    />
                    Availability
                  </span>
                  <span className={isOutOfStock ? "text-burgundy" : "text-ink"}>
                    {isOutOfStock
                      ? "Sold out"
                      : `${product?.totalStock} in stock`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 text-stone">
                  <span className="flex items-center gap-2">
                    <LocalShippingIcon
                      sx={{ fontSize: 18 }}
                      className="text-champagne"
                    />
                    Shipping
                  </span>
                  <span className="text-ink">Complimentary over ₹1,999</span>
                </div>
                <div className="flex items-center justify-between gap-4 text-stone">
                  <span className="flex items-center gap-2">
                    <AutorenewIcon
                      sx={{ fontSize: 18 }}
                      className="text-champagne"
                    />
                    Returns
                  </span>
                  <span className="text-ink">Thirty days, effortless</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => onAddToCart?.(product?._id, product?.totalStock)}
                className="mt-7 w-full border border-ink bg-transparent py-4 text-[10px] uppercase tracking-[0.28em] text-ink transition-colors duration-300 hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:border-line disabled:text-stone disabled:hover:bg-transparent"
              >
                {isOutOfStock ? "Sold out" : "Add to bag"}
              </button>
              <p className="mt-3 text-center text-[9px] uppercase tracking-[0.25em] text-stone">
                Secure checkout with YoursMart
              </p>
            </div>
          </div>

          <Divider sx={{ borderColor: "#e4ddd1" }} />

          <div className="grid gap-10 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-champagne" />
                <span className="text-[10px] uppercase tracking-[0.32em] text-stone">
                  Client feedback
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl text-ink">
                Share your review
              </h3>

              <div className="mt-5 border border-line bg-white p-5">
                <Rating
                  value={rating}
                  onChange={(event, newValue) => setRating(newValue || 0)}
                  sx={ratingSx}
                />

                <textarea
                  rows={4}
                  value={reviewText}
                  onChange={(event) => setReviewText(event.target.value)}
                  placeholder="How does it wear, feel, live?"
                  className="mt-4 w-full resize-none border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-stone/70 focus:border-ink focus:outline-none"
                />

                <button
                  type="button"
                  onClick={handleAddReview}
                  disabled={!rating || !reviewText.trim()}
                  className="mt-4 w-full border border-ink bg-ink px-6 py-3 text-[10px] uppercase tracking-[0.26em] text-ivory transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-stone"
                >
                  Submit review
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-champagne" />
                  <span className="text-[10px] uppercase tracking-[0.32em] text-stone">
                    What clients say
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-stone">
                  {reviews?.length || 0} total
                </span>
              </div>

              <div className="lux-scroll mt-5 max-h-[420px] space-y-4 overflow-y-auto pr-2">
                {reviews?.length ? (
                  reviews.map((review) => (
                    <article
                      key={review?._id}
                      className="border border-line bg-paper px-5 py-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm text-ivory">
                            {String(review?.userName || "?")
                              .charAt(0)
                              .toUpperCase()}
                          </span>
                          <div>
                            <p className="text-sm text-ink">
                              {review?.userName || "Guest"}
                            </p>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-stone">
                              {review?.time || ""}
                            </p>
                          </div>
                        </div>
                        <Rating
                          value={Number(review?.reviewvalue) || 0}
                          readOnly
                          size="small"
                          sx={ratingSx}
                        />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-stone">
                        {review?.reviewMessage}
                      </p>
                    </article>
                  ))
                ) : (
                  <div className="border border-line bg-paper px-6 py-12 text-center">
                    <p className="font-display text-xl text-ink">
                      No reviews yet.
                    </p>
                    <p className="mt-2 text-sm text-stone">
                      Be the first to share your impressions.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailDialog;
