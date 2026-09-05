import connectDB from '../../../backend/config/db';
import jwt from 'jsonwebtoken';

const userSignUpController = require('../../../backend/controller/user/userSignUp');
const userSignInController = require('../../../backend/controller/user/userSignIn');
const userDetailsController = require('../../../backend/controller/user/userDetails');
const userLogout = require('../../../backend/controller/user/userLogout');
const allUsers = require('../../../backend/controller/user/allUsers');
const updateUser = require('../../../backend/controller/user/updateUser');
const deleteUser = require('../../../backend/controller/user/deleteUser');
const forgotPassword = require('../../../backend/controller/user/forgotPassword');
const verifyOTP = require('../../../backend/controller/user/verifyOTP');
const changePassword = require('../../../backend/controller/user/changePassword');
const addToCartController = require('../../../backend/controller/user/addToCartController');
const countAddToCartProduct = require('../../../backend/controller/user/countAddToCartProduct');
const addToCartViewProduct = require('../../../backend/controller/user/addToCartViewProduct');
const updateAddToCartProduct = require('../../../backend/controller/user/updateAddToCartProduct');
const deleteAddToCartProduct = require('../../../backend/controller/user/deleteAddToCartProduct');
const UploadProductController = require('../../../backend/controller/product/uploadProduct');
const getProductController = require('../../../backend/controller/product/getProduct');
const updateProductController = require('../../../backend/controller/product/updateProduct');
const deleteProductController = require('../../../backend/controller/product/deleteProduct');
const getCategoryProduct = require('../../../backend/controller/product/getCategoryProductOne');
const getCategoryWiseProduct = require('../../../backend/controller/product/getCategoryWiseProduct');
const getProductDetails = require('../../../backend/controller/product/getProductDetails');
const searchProduct = require('../../../backend/controller/product/searchProduct');
const filterProduct = require('../../../backend/controller/product/filterProduct');
const getFeaturedProduct = require('../../../backend/controller/product/getFeaturedProduct');
const getBestSellingProduct = require('../../../backend/controller/product/getBestSellingProduct');
const getHomeCategoryProduct = require('../../../backend/controller/product/getHomeCategoryProduct');
const addReview = require('../../../backend/controller/product/addReview');
const allReviews = require('../../../backend/controller/product/getAllReviews');
const deleteReview = require('../../../backend/controller/product/deleteReview');
const placeOrderController = require('../../../backend/controller/order/placeOrder');
const allOrder = require('../../../backend/controller/order/allOrder');
const { uploadImageToDb } = require('../../../backend/controller/image/uploadImage');
const getAllImages = require('../../../backend/controller/image/getAllImages');
const seedProductsController = require('../../../backend/controller/product/seedProducts');

let dbConnected = false;

function getHandler(module) {
  if (!module) return null;
  if (typeof module === 'function') return module;
  if (module && typeof module.default === 'function') return module.default;
  if (module && typeof module.handler === 'function') return module.handler;
  if (module && typeof module === 'object') {
    for (const key of Object.keys(module)) {
      if (typeof module[key] === 'function') return module[key];
    }
  }
  return null;
}

const routeModules = {
  'health': { method: 'GET', handler: null, inline: (req, res) => res.json({ status: "OK", message: "Backend running", timestamp: new Date().toISOString() }) },
  'signup': { method: 'POST', module: userSignUpController },
  'signin': { method: 'POST', module: userSignInController },
  'user-details': { method: 'GET', module: userDetailsController },
  'userLogout': { method: 'GET', module: userLogout },
  'forgot-password': { method: 'POST', module: forgotPassword },
  'verify-otp': { method: 'POST', module: verifyOTP },
  'change-password': { method: 'POST', module: changePassword },
  'all-user': { method: 'GET', module: allUsers, adminOnly: true },
  'update-user': { method: 'POST', module: updateUser, adminOnly: true },
  'delete-user': { method: 'POST', module: deleteUser, adminOnly: true },
  'upload-product': { method: 'POST', module: UploadProductController, adminOnly: true },
  'get-product': { method: 'GET', module: getProductController },
  'update-product': { method: 'POST', module: updateProductController, adminOnly: true },
  'delete-product': { method: 'POST', module: deleteProductController, adminOnly: true },
  'get-categoryProduct': { method: 'GET', module: getCategoryProduct },
  'category-product': { method: 'POST', module: getCategoryWiseProduct },
  'product-details': { method: 'POST', module: getProductDetails },
  'search': { method: 'GET', module: searchProduct },
  'filter-product': { method: 'POST', module: filterProduct },
  'get-featured-product': { method: 'GET', module: getFeaturedProduct },
  'get-best-selling-product': { method: 'GET', module: getBestSellingProduct },
  'get-home-category-product': { method: 'POST', module: getHomeCategoryProduct },
  'addtocart': { method: 'POST', module: addToCartController },
  'countAddToCartProduct': { method: 'GET', module: countAddToCartProduct },
  'view-card-product': { method: 'GET', module: addToCartViewProduct },
  'update-cart-product': { method: 'POST', module: updateAddToCartProduct },
  'delete-cart-product': { method: 'POST', module: deleteAddToCartProduct },
  'place-order': { method: 'POST', module: placeOrderController },
  'all-orders': { method: 'GET', module: allOrder },
  'add-review': { method: 'POST', module: addReview },
  'all-reviews': { method: 'GET', module: allReviews },
  'delete-review': { method: 'POST', module: deleteReview, adminOnly: true },
  'upload-image': { method: 'POST', module: uploadImageToDb },
  'images': { method: 'GET', module: getAllImages },
  'seed-products': { method: 'POST', module: seedProductsController },
};

function serializeCookie(name, value, options = {}) {
  let str = `${name}=${encodeURIComponent(value)}`;
  if (options.maxAge !== undefined) str += `; Max-Age=${Math.floor(options.maxAge)}`;
  if (options.domain) str += `; Domain=${options.domain}`;
  if (options.path) str += `; Path=${options.path}`;
  else str += '; Path=/';
  if (options.expires) str += `; Expires=${options.expires.toUTCString()}`;
  if (options.httpOnly !== false) str += '; HttpOnly';
  if (options.secure) str += '; Secure';
  if (options.sameSite) str += `; SameSite=${options.sameSite}`;
  return str;
}

async function handleRequest(request, params) {
  if (!dbConnected) {
    await connectDB();
    dbConnected = true;
  }

  const slug = params.slug.join('/');
  const method = request.method;

  const route = routeModules[slug];
  if (!route) {
    return Response.json({ error: 'Not found', slug, method }, { status: 404 });
  }

  if (route.method !== method) {
    return Response.json({ error: 'Method not allowed', slug, method, allowed: route.method }, { status: 405 });
  }

  const cookieHeader = request.headers.get('cookie');

  if (route.adminOnly) {
    let token = null;
    if (cookieHeader) {
      const tokenMatch = cookieHeader.match(/token=([^;]+)/);
      if (tokenMatch) token = tokenMatch[1];
    }
    if (!token) {
      const authHeader = request.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.slice(7);
      }
    }
    if (!token) {
      return Response.json({ error: true, message: 'Please login first', success: false }, { status: 401 });
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      if (decoded.role !== 'admin') {
        return Response.json({ error: true, message: 'Access denied. Admin only.', success: false }, { status: 403 });
      }
    } catch (err) {
      return Response.json({ error: true, message: 'Invalid or expired token', success: false }, { status: 401 });
    }
  }

  let fn = route.handler;
  if (!fn && route.module) {
    fn = getHandler(route.module);
  }

  if (route.inline) {
    fn = route.inline;
  }

  if (!fn) {
    return Response.json({ error: 'No handler function found for route: ' + slug }, { status: 500 });
  }

  let cookiesToSet = [];
  let responseBody = null;
  let responseStatus = 200;

  const parseBody = async () => {
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return await request.json();
    }
    if (contentType.includes('application/x-www-form-urlencoded')) {
      const text = await request.text();
      const params = new URLSearchParams(text);
      const obj = {};
      for (const [key, value] of params) {
        obj[key] = value;
      }
      return obj;
    }
    if (contentType.includes('multipart/form-data')) {
      return await request.formData();
    }
    return await request.text();
  };

  let parsedBody = null;
  try {
    parsedBody = await parseBody();
  } catch (e) {
    parsedBody = {};
  }

  const cookies = {};
  if (cookieHeader) {
    cookieHeader.split(';').forEach(c => {
      const [key, ...val] = c.split('=');
      cookies[key.trim()] = decodeURIComponent(val.join('='));
    });
  }

  const expressReq = {
    method,
    url: new URL(request.url).pathname,
    body: parsedBody,
    headers: Object.fromEntries(request.headers.entries()),
    cookies,
    query: Object.fromEntries(new URL(request.url).searchParams.entries()),
    params: { slug: params.slug },
    file: null,
    userId: null,
    userEmail: null,
    userRole: null,
  };

  if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      try {
        const formData = parsedBody;
        const file = formData.get('image') || formData.get('file');
        if (file && typeof file === 'object' && file.arrayBuffer) {
          const buffer = Buffer.from(await file.arrayBuffer());
          expressReq.file = {
            buffer,
            mimetype: file.type,
            originalname: file.name,
            size: file.size,
          };
          expressReq.body = {};
          for (const [key, value] of formData.entries()) {
            if (key !== 'image' && key !== 'file') {
              expressReq.body[key] = value;
            }
          }
        }
      } catch (e) {
        console.error('FormData parse error:', e);
      }
    }
  }

  const expressRes = {
    _statusCode: 200,
    status(code) {
      this._statusCode = code;
      return this;
    },
    json(body) {
      responseBody = body;
      responseStatus = this._statusCode;
      return this;
    },
    send(body) {
      responseBody = body;
      responseStatus = this._statusCode;
      return this;
    },
    setHeader() {},
    getHeader() { return null; },
    cookie(name, value, options = {}) {
      cookiesToSet.push({ name, value, options });
    },
    clearCookie(name, options = {}) {
      cookiesToSet.push({ name, value: '', options: { ...options, maxAge: 0, path: '/' } });
    },
    locals: {},
  };

  try {
    await fn(expressReq, expressRes, () => {});
  } catch (err) {
    console.error('Route error:', slug, err);
    return Response.json({ error: err.message || String(err) }, { status: 500 });
  }

  const headers = { 'Content-Type': 'application/json' };
  cookiesToSet.forEach(({ name, value, options }) => {
    const cookieStr = serializeCookie(name, value, {
      ...options,
      httpOnly: options.httpOnly !== false,
      secure: process.env.NODE_ENV === 'production',
    });
    headers['Set-Cookie'] = cookieStr;
  });

  return Response.json(responseBody, { status: responseStatus, headers });
}

export async function GET(request, context) {
  const params = await context.params;
  return handleRequest(request, params);
}

export async function POST(request, context) {
  const params = await context.params;
  return handleRequest(request, params);
}

export async function PUT(request, context) {
  const params = await context.params;
  return handleRequest(request, params);
}

export async function DELETE(request, context) {
  const params = await context.params;
  return handleRequest(request, params);
}
