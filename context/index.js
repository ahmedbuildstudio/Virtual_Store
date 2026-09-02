'use client';

import { createContext } from "react";

const defaultContext = {
  fetchUserDetails: () => {},
  cartProductCount: 0,
  fetchUserAddToCart: () => {},
  currency: 'INR',
  setCurrency: () => {},
};

const Context = createContext(defaultContext);

export default Context;