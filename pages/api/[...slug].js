import connectDB from '../../../client/backend/config/db';
import authToken from '../../../client/backend/middleware/authToken';
import multer from 'multer';

// Load all controllers via require (CommonJS)
const userSignUpController = require('../../../client/backend/controller/user/userSignUp');
const userSignInController = require('../../../client/backend/controller/user/userSignIn');
const userDetailsController = require('../../../client/backend/controller/user/userDetails');
const userLogout = require('../../../client/backend/controller/user/userLogout');
const allUsers = require('../../../client/backend/controller/user/allUsers');
const updateUser = require('../../../client/backend/controller/user/updateUser');
const deleteUser = require('../../../client/backend/controller/user/deleteUser');
const forgotPassword = require('../../../client/backend/controller/user/forgotPassword');
const verifyOTP = require('../../../client/backend/controller/user/verifyOTP');
const changePassword = require('../../../client/backend/controller/user/changePassword');
const addToCartController = require('../../../client/backend/controller/user/addToCartController');
const countAddToCartProduct = require('../../../client/backend/controller/user/countAddToCartProduct');
const addToCartViewProduct = require('../../../client/backend/controller/user/addToCartViewProduct');
const updateAddToCartProduct = require('../../../client/backend/controller/user/updateAddToCartProduct');
const deleteAddToCartProduct = require('../../../client/backend/controller/user/deleteAddToCartProduct');
const UploadProductController = require('../../../client/backend/controller/product/uploadProduct');
const getProductController = require('../../../client/backend/controller/product/getProduct');
const updateProductController = require('../../../client/backend/controller/product/updateProduct');
const deleteProductController = require('../../../client/backend/controller/product/deleteProduct');
const getCategoryProduct = require('../../../client/backend/controller/product/getCategoryProductOne');
const getCategoryWiseProduct = require('../../../client/backend/controller/product/getCategoryWiseProduct');
const getProductDetails = require('../../../client/backend/controller/product/getProductDetails');
const searchProduct = require('../../../client/backend/controller/product/searchProduct');
const filterProduct = require('../../../client/backend/controller/product/filterProduct');
const getFeaturedProduct = require('../../../client/backend/controller/product/getFeaturedProduct');
const getBestSellingProduct = require('../../../client/backend/controller/product/getBestSellingProduct');
const getHomeCategoryProduct = require('../../../client/backend/controller/product/getHomeCategoryProduct');
const addReview = require('../../../client/backend/controller/product/addReview');
const allReviews = require('../../../client/backend/controller/product/getAllReviews');
const deleteReview = require('../../../client/backend/controller/product/deleteReview');
const placeOrderController = require('../../../client/backend/controller/order/placeOrder');
const allOrder = require('../../../client/backend/controller/order/allOrder');
const uploadImageToDb = require('../../../client/backend/controller/image/uploadImage');
const getImage = require('../../../client/backend/controller/image/getImage');
const getAllImages = require('../../../client/backend/controller/image/getAllImages');

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Route table: [method, path, ...middleware/controllers]
const routes = [
  ['GET', 'health', (req, res) => res.json({ status: "OK", message: "Backend running", timestamp: new Date().toISOString() })],
  ['POST', 'signup', userSignUpController],
  ['POST', 'signin', userSignInController],
  ['GET', 'user-details', authToken, userDetailsController],
  ['GET', 'userLogout', userLogout],
  ['POST', 'forgot-password', forgotPassword],
  ['POST', 'verify-otp', verifyOTP],
  ['POST', 'change-password', changePassword],
  ['GET', 'all-user', authToken, allUsers],
  ['POST', 'update-user', authToken, updateUser],
  ['POST', 'delete-user', authToken, deleteUser],
  ['POST', 'upload-product', authToken, UploadProductController],
  ['GET', 'get-product', getProductController],
  ['POST', 'update-product', authToken, updateProductController],
  ['POST', 'delete-product', authToken, deleteProductController],
  ['GET', 'get-categoryProduct', getCategoryProduct],
  ['POST', 'category-product', getCategoryWiseProduct],
  ['POST', 'product-details', getProductDetails],
  ['GET', 'search', searchProduct],
  ['POST', 'filter-product', filterProduct],
  ['GET', 'get-featured-product', getFeaturedProduct],
  ['GET', 'get-best-selling-product', getBestSellingProduct],
  ['POST', 'get-home-category-product', getHomeCategoryProduct],
  ['POST', 'addtocart', authToken, addToCartController],
  ['GET', 'countAddToCartProduct', authToken, countAddToCartProduct],
  ['GET', 'view-card-product', authToken, addToCartViewProduct],
  ['POST', 'update-cart-product', authToken, updateAddToCartProduct],
  ['POST', 'delete-cart-product', authToken, deleteAddToCartProduct],
  ['POST', 'place-order', authToken, placeOrderController],
  ['GET', 'all-orders', authToken, allOrder],
  ['POST', 'add-review', authToken, addReview],
  ['GET', 'all-reviews', allReviews],
  ['POST', 'delete-review', authToken, deleteReview],
  ['POST', 'upload-image', authToken, upload.single('image'), uploadImageToDb],
  ['GET', /^image\/(.+)/, getImage],
  ['GET', 'images', getAllImages],
];

export default async function handler(req, res) {
  // Connect DB once
  if (!handler._dbConnected) {
    await connectDB();
    handler._dbConnected = true;
  }

  const url = new URL(req.url, 'http://localhost');
  let slug = url.pathname.replace(/^\/api\//, '');
  if (slug.endsWith('/')) slug = slug.slice(0, -1);
  const method = req.method;

  for (const [routeMethod, path, ...fns] of routes) {
    let match = false;
    if (typeof path === 'string') {
      match = slug === path;
    } else if (path instanceof RegExp) {
      match = path.test(slug);
    }

    if (match && method === routeMethod) {
      // Wrap Next.js req/res to Express-style
      const expressRes = {
        _res: res,
        json: (body) => { res.status(200).json(body); },
        status: (code) => { res.status(code); return this; },
        send: (body) => { res.send(body); },
        sendFile: (p) => { /* serve static */ },
        setHeader: () => {},
        locals: {},
      };

      try {
        await Promise.all(fns.map(fn => fn(req, expressRes, () => {})));
      } catch (err) {
        res.status(500).json({ error: err.message || String(err) });
      }
      return;
    }
  }

  res.status(404).json({ error: 'Not found' });
}
