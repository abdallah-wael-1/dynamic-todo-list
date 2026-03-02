// ToastContext.js
import React, { createContext, useState, useContext } from "react";
import MySnackBar from "../components/MySnackBar";

// أولاً عرّف الـ Context فوق
const ToastContext = createContext({});

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(msg) {
    setOpen(true);
    setMessage(msg);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <MySnackBar open={open} message={message} />
      {children}
    </ToastContext.Provider>
  );
};

// الـ Hook
export const useToast = () => {
  return useContext(ToastContext);
};
