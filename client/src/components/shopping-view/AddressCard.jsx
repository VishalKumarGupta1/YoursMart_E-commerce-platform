import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const AddressCard = ({
  address,
  handleDeleteAddress,
  handleEditAddress,
  isCheckout,
  setCurrentSelectedAddress,
  currentSelectedAddress,
}) => {
  const isSelected = currentSelectedAddress?._id === address?._id;

  return (
    <div
      onClick={() => isCheckout && setCurrentSelectedAddress?.(address)}
      className={`relative flex h-full flex-col border p-5 transition-colors duration-300 ${
        isSelected ? "border-ink bg-ivory" : "border-line bg-paper"
      } ${isCheckout ? "cursor-pointer hover:border-champagne" : ""}`}
    >
      {isCheckout && (
        <span
          className={`absolute right-4 top-4 flex h-4 w-4 items-center justify-center rounded-full border ${
            isSelected ? "border-ink bg-ink" : "border-line bg-transparent"
          }`}
          aria-hidden="true"
        >
          {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-ivory" />}
        </span>
      )}

      {!isCheckout && (
        <div className="absolute right-3 top-3 flex items-center gap-1">
          <button
            type="button"
            aria-label="Edit address"
            onClick={(event) => {
              event.stopPropagation();
              handleEditAddress(address);
            }}
            className="flex h-8 w-8 items-center justify-center text-stone transition-colors duration-300 hover:text-ink"
          >
            <EditIcon sx={{ fontSize: 16 }} />
          </button>
          <button
            type="button"
            aria-label="Delete address"
            onClick={(event) => {
              event.stopPropagation();
              handleDeleteAddress(address._id);
            }}
            className="flex h-8 w-8 items-center justify-center text-stone transition-colors duration-300 hover:text-burgundy"
          >
            <DeleteIcon sx={{ fontSize: 16 }} />
          </button>
        </div>
      )}

      <p className="text-[9px] uppercase tracking-[0.25em] text-stone">
        {isSelected ? "Selected" : "Saved address"}
      </p>

      <h3 className="mt-2 max-w-[85%] font-display text-lg leading-snug text-ink">
        {address.address}
      </h3>

      <div className="mt-3 space-y-1 text-sm text-stone">
        <p>{address.city}</p>
        <p>{address.phone}</p>
        <p>PIN {address.pincode}</p>
        {address.notes && (
          <p className="border-t border-line pt-2 text-stone/80">
            {address.notes}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddressCard;
