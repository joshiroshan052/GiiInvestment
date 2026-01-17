"use client";

import { useRef, useEffect } from "react";
import useSiteStore from "./useSiteStore";

const StoreInitializer = ({ siteSettings }) => {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      useSiteStore.getState().initializeStore(siteSettings);
      initialized.current = true;
    }
  }, [siteSettings]);
  return null;
};

export default StoreInitializer;
