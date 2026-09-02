'use client';

import '../app/globals.css';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import Context from '../context';
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUserDetails, setUserLoading } from '../store/userSlice';
import SummaryApi from '../common';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Providers({ children }) {
  const dispatch = useDispatch();
  const [cartProductCount, setCartProductCount] = useState(0);
  const [currency, setCurrency] = useState('INR');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedCurrency = localStorage.getItem('currency') || 'INR';
    setCurrency(savedCurrency);
  }, []);

  const handleCurrencyChange = (newCurrency) => {
    setCurrency(newCurrency);
    localStorage.setItem('currency', newCurrency);
  };

  const fetchUserDetails = async () => {
    try {
      const dataResponse = await fetch(SummaryApi.current_user.url, {
        method: SummaryApi.current_user.method,
        credentials: 'include',
      });
      const dataApi = await dataResponse.json();
      if (dataApi.success) {
        dispatch(setUserDetails(dataApi.data));
      } else {
        dispatch(setUserLoading(false));
      }
    } catch (error) {
      console.log('Error fetching user details:', error);
      dispatch(setUserLoading(false));
    }
  };

  const fetchUserAddToCart = async () => {
    try {
      const dataResponse = await fetch(SummaryApi.addToCartProductCount.url, {
        method: SummaryApi.addToCartProductCount.method,
        credentials: 'include',
      });
      const dataApi = await dataResponse.json();
      setCartProductCount(dataApi?.data?.count);
    } catch (error) {
      console.log('Error fetching cart count:', error);
    }
  };

  useEffect(() => {
    fetchUserDetails();
    fetchUserAddToCart();
  }, [dispatch]);

  if (!mounted) {
    return (
      <div className="min-h-screen">
        <main className="min-h-[calc(100vh-120px)] pt-16">
          {children}
        </main>
      </div>
    );
  }

  return (
    <Context.Provider value={{
      fetchUserDetails,
      cartProductCount,
      fetchUserAddToCart,
      currency,
      setCurrency: handleCurrencyChange,
    }}>
      <ToastContainer position="top-left" />
      <Header />
      <main className="min-h-[calc(100vh-120px)] pt-16">
        {children}
      </main>
      <Footer />
    </Context.Provider>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Providers>
        <Component {...pageProps} />
      </Providers>
    </Provider>
  );
}