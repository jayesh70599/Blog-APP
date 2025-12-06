import { useState, useEffect } from "react";

let toastFn;

export const showToast = (message, type = "success") => {
  if (toastFn) toastFn({ message, type });
};

const Toast = () => {
  const [state, setState] = useState(null);

  useEffect(() => {
    toastFn = setState;
  }, []);

  useEffect(() => {
    if (state) {
      const timer = setTimeout(() => setState(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  if (!state) return null;

  return (
    <div className={`toast toast-${state.type}`}>
      {state.message}
    </div>
  );
};

export default Toast;
