import SummaryApi from "../common"
import { toast } from 'react-toastify'

const addToCart = async(e, id) =>{
    e?.stopPropagation()
    e?.preventDefault()

    // Check if user is logged in before allowing add to cart
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null
    if (!token) {
        toast.error('Please login first to add items to cart')
        if (typeof window !== 'undefined') {
            window.location.href = '/login'
        }
        return { error: true, message: 'Please login first' }
    }

    const response = await fetch(SummaryApi.addToCartProduct.url,{
        method : SummaryApi.addToCartProduct.method,
        credentials : 'include',
        headers : {
            "content-type" : 'application/json'
        },
        body : JSON.stringify(
            { productId : id }
        )
    })

    const responseData = await response.json()

    if(responseData.success){
        toast.success(responseData.message || 'Product added to cart!')
    }

    if(responseData.error){
        toast.error(responseData.message || 'Failed to add to cart')
    }

    return responseData
}

export default addToCart

