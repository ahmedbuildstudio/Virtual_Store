'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUserDetails, setUserLoading } from '../store/userSlice';
import SummaryApi from '../common';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Context from '../context';

export default function Providers({ children }) {
  const dispatch = useDispatch();
  const [cartProductCount, setCartProductCount] = useState(0);
  const [currency, setCurrency] = useState('INR');
  const [mounted, setMounted] = useState(false);

  // Get user from Redux store
  const user = useSelector(state => state?.user?.user);

  useEffect(() => {
    setMounted(true);
    const savedCurrency = localStorage.getItem('currency') || 'INR';
    setCurrency(savedCurrency);

    // Restore user from localStorage if exists (for immediate display)
    const storedUser = localStorage.getItem('userData');
    if (storedUser && !user) {
      try {
        const userData = JSON.parse(storedUser);
        dispatch(setUserDetails(userData));
      } catch (e) {
        console.error('Error parsing stored user:', e);
      }
    }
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
        // Also update localStorage
        localStorage.setItem('userData', JSON.stringify(dataApi.data));
      } else {
        dispatch(setUserLoading(false));
        // Clear stored data if not logged in
        localStorage.removeItem('userData');
        localStorage.removeItem('authToken');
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
      setCartProductCount(dataApi?.data?.count || 0);
    } catch (error) {
      console.log('Error fetching cart count:', error);
    }
  };

  useEffect(() => {
    // Only fetch if we have a stored token
    const token = localStorage.getItem('authToken');
    if (token) {
      fetchUserDetails();
      fetchUserAddToCart();
    } else {
      dispatch(setUserLoading(false));
    }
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
      user,
      fetchUserAddToCart,
      cartProductCount,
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

