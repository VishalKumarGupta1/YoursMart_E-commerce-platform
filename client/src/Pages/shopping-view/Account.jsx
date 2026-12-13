import { useState } from "react";
import { Tabs, Tab } from "@mui/material";
import accImg from "../../../public/Assests/accountpage.png";
import ShoppingOrders from "../../components/shopping-view/ShoppingOrders";
import Address from "../../components/shopping-view/Address";

const Account = () => {
  const [tabValue, setTabValue] = useState("orders");

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <div className="flex flex-col">
      <div className="relative h-[220px] w-full overflow-hidden bg-ivory">
        <img
          src={accImg}
          alt="Account"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[9px] uppercase tracking-[0.35em] text-ivory/80">
            Private client
          </p>
          <h1 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">
            Your account
          </h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 py-10">
        <div className="border border-line bg-paper p-6 sm:p-8">
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            sx={{
              minHeight: 0,
              borderBottom: "1px solid #e4ddd1",
              "& .MuiTabs-indicator": {
                backgroundColor: "#b9985a",
                height: 2,
              },
              "& .MuiTab-root": {
                minHeight: 0,
                py: 1.5,
                px: { xs: 1.5, sm: 2.5 },
                fontFamily: "Jost, sans-serif",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#7a7469",
              },
              "& .Mui-selected": {
                color: "#141210",
              },
            }}
          >
            <Tab label="Orders" value="orders" />
            <Tab label="Addresses" value="address" />
          </Tabs>

          <div className="pt-6">
            {tabValue === "orders" && <ShoppingOrders />}
            {tabValue === "address" && <Address isCheckout={false} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
