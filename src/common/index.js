const backendDomain = process.env.NEXT_PUBLIC_API_URL || '';

const SummaryApi = {
    signUP : {
        url : `${backendDomain}/api/signup`,
        method : "post"
    },
    signIn : {
        url : `${backendDomain}/api/signin`,
        method : "post"
    },
    current_user : {
        url : `${backendDomain}/api/user-details`,
        method : "get"
    },
    logout_user : {
        url : `${backendDomain}/api/userLogout`,
        method : 'get'
    },
    allUser : {
        url : `${backendDomain}/api/all-user`,
        method : 'get'
    },
    updateUser : {
        url : `${backendDomain}/api/update-user`,
        method : "post"
    },
    deleteUser : {
        url : `${backendDomain}/api/delete-user`,
        method : "post"
    },
    uploadProduct : {
        url : `${backendDomain}/api/upload-product`,
        method : 'post'
    },
    allProduct : {
        url : `${backendDomain}/api/get-product`,
        method : 'get'
    },
    updateProduct : {
        url : `${backendDomain}/api/update-product`,
        method  : 'post'
    },
    deleteProduct : {
        url : `${backendDomain}/api/delete-product`,
        method  : 'post'
    },
    categoryProduct : {
        url : `${backendDomain}/api/get-categoryProduct`,
        method : 'get'
    },
    categoryWiseProduct : {
        url : `${backendDomain}/api/category-product`,
        method : 'post'
    },
    productDetails : {
        url : `${backendDomain}/api/product-details`,
        method : 'post'
    },
    addToCartProduct : {
        url : `${backendDomain}/api/addtocart`,
        method : 'post'
    },
    addToCartProductCount : {
        url : `${backendDomain}/api/countAddToCartProduct`,
        method : 'get'
    },
    addToCartProductView : {
        url : `${backendDomain}/api/view-card-product`,
        method : 'get'
    },
    updateCartProduct : {
        url : `${backendDomain}/api/update-cart-product`,
        method : 'post'
    },
    deleteCartProduct : {
        url : `${backendDomain}/api/delete-cart-product`,
        method : 'post'
    },
    searchProduct : {
        url : `${backendDomain}/api/search`,
        method : 'get'
    },
    filterProduct : {
        url : `${backendDomain}/api/filter-product`,
        method : 'post'
    },
    getFeaturedProduct : {
        url : `${backendDomain}/api/get-featured-product`,
        method : 'get'
    },
    getBestSellingProduct : {
        url : `${backendDomain}/api/get-best-selling-product`,
        method : 'get'
    },
    getHomeCategoryProduct : {
        url : `${backendDomain}/api/get-home-category-product`,
        method : 'post'
    },
    uploadImage : {
        url : `${backendDomain}/api/upload-image`,
        method : 'post'
    },
    getImage : {
        url : `${backendDomain}/api/image`,
        method : 'get'
    },
    getAllImages : {
        url : `${backendDomain}/api/images`,
        method : 'get'
    },
    forgotPassword : {
        url : `${backendDomain}/api/forgot-password`,
        method : 'post'
    },
    verifyOTP : {
        url : `${backendDomain}/api/verify-otp`,
        method : 'post'
    },
    changePassword : {
        url : `${backendDomain}/api/change-password`,
        method : 'post'
    },
    allOrder : {
        url : `${backendDomain}/api/all-orders`,
        method : 'get'
    },
    placeOrder : {
        url : `${backendDomain}/api/place-order`,
        method : 'post'
    },
    addReview : {
        url : `${backendDomain}/api/add-review`,
        method : 'post'
    },
    allReviews : {
        url : `${backendDomain}/api/all-reviews`,
        method : 'get'
    },
    deleteReview : {
        url : `${backendDomain}/api/delete-review`,
        method : 'post'
    }
}


export default SummaryApi
