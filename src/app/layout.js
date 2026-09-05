'use client';

import '../styles/globals.css';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import Providers from './providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <Providers>
            {children}
          </Providers>
        </Provider>
      </body>
    </html>
  );
}
