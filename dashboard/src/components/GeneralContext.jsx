import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  openOrderWindow: () => {},
  closeBuyWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [orderState, setOrderState] = useState({
    isOpen: false,
    uid: "",
    mode: "BUY",
    price: 0,
    product: "CNC",
  });

  const handleOpenOrderWindow = (
    uid,
    mode = "BUY",
    price = 0,
    product = "CNC"
  ) => {
    setOrderState({
      isOpen: true,
      uid,
      mode,
      price,
      product,
    });
  };

  const handleCloseBuyWindow = () => {
    setOrderState((prev) => ({ ...prev, isOpen: false, uid: "" }));
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: (uid, price = 0) =>
          handleOpenOrderWindow(uid, "BUY", price, "CNC"),
        openOrderWindow: handleOpenOrderWindow,
        closeBuyWindow: handleCloseBuyWindow,
      }}
    >
      {children}
      {orderState.isOpen && (
        <BuyActionWindow
          uid={orderState.uid}
          initialMode={orderState.mode}
          initialPrice={orderState.price}
          initialProduct={orderState.product}
        />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
