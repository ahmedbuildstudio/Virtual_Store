'use client';

import React, { useContext, useEffect, useState } from 'react'
import SummaryApi from '../../../common'
import displayCurrency from '../../../lib/utils/displayCurrency'
import moment from 'moment'
import Context from '../../../context'

export const dynamic = 'force-dynamic'

const AllOrders = () => {
  const [orders, setOrders] = useState([])
  const { currency } = useContext(Context)

  const fetchOrders = async () => {
    const response = await fetch(SummaryApi.allOrder.url,{
        method : SummaryApi.allOrder.method,
        credentials : 'include'
    })
    const dataResponse = await response.json()

    if(dataResponse.success){
      setOrders(dataResponse.data)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  return (
    <div className='w-full'>
      <div className='bg-white py-4 px-6 rounded-lg shadow-md mb-4'>
        <h2 className='font-bold text-2xl text-slate-900'>All Orders</h2>
        <p className='text-sm text-slate-600 mt-1'>Manage and track customer orders</p>
      </div>

      <div className='bg-white rounded-lg shadow-md overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead>
              <tr className='bg-slate-900 text-white'>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Sr.</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Order Id</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Customer Name</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Phone</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Total Amount</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Status</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order, index) => (
                  <tr key={order._id} className='border-b border-slate-200 hover:bg-slate-50 transition-colors'>
                    <td className='px-6 py-4 text-sm text-slate-900'>{index + 1}</td>
                    <td className='px-6 py-4 text-sm text-slate-600 font-mono text-xs'>{order?._id?.slice(-8)}</td>
                    <td className='px-6 py-4 text-sm text-slate-900 font-medium'>{order?.address?.name}</td>
                    <td className='px-6 py-4 text-sm text-slate-600'>{order?.address?.phone}</td>
                    <td className='px-6 py-4 text-sm text-slate-900 font-semibold'>{displayCurrency(order?.totalAmount, currency)}</td>
                    <td className='px-6 py-4 text-sm'>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order?.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' :
                        order?.orderStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        order?.orderStatus === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order?.orderStatus}
                      </span>
                    </td>
                    <td className='px-6 py-4 text-sm text-slate-600'>
                      {moment(order?.createdAt).format('DD MMM YYYY')}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='7' className='px-6 py-8 text-center text-slate-600'>
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AllOrders
