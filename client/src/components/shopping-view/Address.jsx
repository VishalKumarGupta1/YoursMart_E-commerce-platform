import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewAddress,
  deleteAddress,
  fetchAllAddress,
  updateAddress,
} from "../../store/shop/address-slice";
import AddressCard from "./AddressCard";

const EMPTY_FORM = {
  address: "",
  city: "",
  phone: "",
  pincode: "",
  notes: "",
};

const labelClass = "text-[9px] uppercase tracking-[0.22em] text-stone";
const inputClass =
  "mt-2 w-full border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors duration-300 placeholder:text-stone/60 focus:border-champagne";

const Address = ({
  isCheckout = false,
  setCurrentSelectedAddress,
  currentSelectedAddress,
}) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { isLoading, addressList } = useSelector((state) => state.shopAddress);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [currentEditedId, setcurrentEditedId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchAllAddress(user._id));
    }
  }, [dispatch, user?._id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (addressList.length > 2 && currentEditedId === null) {
      toast.error("You can add max 3 address");
      setFormData(EMPTY_FORM);
      return;
    }

    currentEditedId
      ? dispatch(
          updateAddress({
            userId: user._id,
            addressId: currentEditedId,
            formData,
          })
        ).then((res) => {
          if (res?.payload?.success) {
            dispatch(fetchAllAddress(user._id));
            toast.success(res?.payload?.message);
            setcurrentEditedId(null);
          } else {
            toast.error(res?.payload?.message);
          }
        })
      : dispatch(addNewAddress({ ...formData, userId: user._id })).then(
          (res) => {
            if (res?.payload?.success) {
              dispatch(fetchAllAddress(user._id));
              toast.success(res?.payload?.message);
            } else {
              toast.error(res?.payload?.message);
            }
          }
        );

    setFormData(EMPTY_FORM);
  };

  const handleDeleteAddress = (id) => {
    dispatch(deleteAddress({ userId: user._id, addressId: id })).then((res) => {
      if (res?.payload?.success) {
        dispatch(fetchAllAddress(user._id));
        toast.success(res?.payload?.message);
      } else {
        toast.error(res?.payload?.message);
      }
    });
  };

  const handleEditAddress = (addressInfo) => {
    setFormData({
      address: addressInfo.address,
      city: addressInfo.city,
      phone: addressInfo.phone,
      pincode: addressInfo.pincode,
      notes: addressInfo.notes,
    });
    setcurrentEditedId(addressInfo._id);
  };

  const handleCancelEdit = () => {
    setFormData(EMPTY_FORM);
    setcurrentEditedId(null);
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {addressList?.length ? (
          addressList.map((item) => (
            <AddressCard
              key={item._id}
              address={item}
              handleDeleteAddress={handleDeleteAddress}
              handleEditAddress={handleEditAddress}
              isCheckout={isCheckout}
              setCurrentSelectedAddress={setCurrentSelectedAddress}
              currentSelectedAddress={currentSelectedAddress}
            />
          ))
        ) : (
          <p className="col-span-full border border-dashed border-line px-6 py-10 text-center text-sm text-stone">
            No saved addresses yet
            {isCheckout
              ? ". Add one from your account to continue."
              : ". Add your first delivery address below."}
          </p>
        )}
      </div>

      {!isCheckout && (
        <div className="mx-auto mt-10 max-w-2xl border border-line bg-paper p-6 sm:p-8">
          <p className="text-[9px] uppercase tracking-[0.3em] text-stone">
            Delivery details
          </p>
          <h2 className="mt-2 font-display text-2xl text-ink">
            {currentEditedId ? "Edit address" : "Add an address"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            <label className={`sm:col-span-2 ${labelClass}`}>
              Address
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House, street, area"
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              City
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Pincode
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="110001"
                required
                className={inputClass}
              />
            </label>

            <label className={`sm:col-span-2 ${labelClass}`}>
              Phone
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                className={inputClass}
              />
            </label>

            <label className={`sm:col-span-2 ${labelClass}`}>
              Notes
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Delivery instructions (optional)"
                className={`${inputClass} resize-none`}
              />
            </label>

            <div className="mt-1 flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={isLoading}
                className="border border-ink bg-ink px-8 py-3 text-[10px] uppercase tracking-[0.25em] text-ivory transition-colors duration-300 hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60"
              >
                {currentEditedId ? "Update address" : "Save address"}
              </button>
              {currentEditedId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-stone transition-colors duration-300 hover:text-ink"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {isLoading && (
            <div className="fixed inset-0 z-[1301] flex items-center justify-center bg-paper/70 backdrop-blur-sm">
              <img src="/loader.gif" height={50} width={50} alt="loading" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Address;
