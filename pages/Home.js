import React from 'react'
import BannerProduct from '../components/BannerProduct'
import ProductGrid from '../components/ProductGrid'
import FeaturedProductSection from '../components/FeaturedProductSection'
import BestSellingProductSection from '../components/BestSellingProductSection'
import useTitle from '../hooks/useTitle'

// Tasteful animation styles that preserve the existing light theme & brand colors
const homeStyles = `
@keyframes vs-fade-up {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes vs-float-soft {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}
.vs-fade-up {
  opacity: 0;
  animation: vs-fade-up 0.7s ease-out forwards;
}
.vs-delay-1 { animation-delay: 0.15s; }
.vs-delay-2 { animation-delay: 0.3s; }
.vs-delay-3 { animation-delay: 0.45s; }
.vs-delay-4 { animation-delay: 0.6s; }
.vs-float-soft { animation: vs-float-soft 6s ease-in-out infinite; }
/* Subtle hover lift for product cards */
.vs-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
.vs-card:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(21, 96, 189, 0.15); }
@media (prefers-reduced-motion: reduce) {
  .vs-fade-up { opacity: 1; animation: none; }
  .vs-float-soft { animation: none; }
  .vs-card, .vs-card:hover { transform: none; box-shadow: none; }
}
`

const Home = () => {
  useTitle('Home - Best Electronics & Tech Store')
  return (
    <div className='bg-[#dee2e6] min-h-screen'>
      <style>{homeStyles}</style>

      {/* Amazon-style Banner - acts as background */}
      <div className='vs-fade-up'>
        <BannerProduct />
      </div>

      {/* First 4 product grids overlapping on the banner */}
      <div className='container mx-auto px-4 -mt-64 md:-mt-75 relative z-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='vs-card vs-fade-up vs-delay-1'><ProductGrid category="airpodes" heading="Top Airpods" /></div>
          <div className='vs-card vs-fade-up vs-delay-2'><ProductGrid category="watches" heading="Smart Watches" /></div>
          <div className='vs-card vs-fade-up vs-delay-3'><ProductGrid category="camera" heading="Cameras & Photography" /></div>
          <div className='vs-card vs-fade-up vs-delay-4'><ProductGrid category="earphones" heading="Earphones & Headphones" /></div>
        </div>
      </div>

      {/* Spacing after overlapping cards */}
      <div className='pt-4 md:pt-8'></div>

      {/* Second Product Grid Section */}
      <div className='container mx-auto px-4 pt-6 pb-8'>
        <div className='mb-4 vs-fade-up'>
          <h2 className='text-2xl md:text-3xl font-bold text-slate-900 mb-1'>Computing & Peripherals</h2>
          <p className='text-slate-600 text-sm'>Everything you need for your workspace</p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='vs-card vs-fade-up vs-delay-1'><ProductGrid category={"Mouse"} heading={"Computer Mouse"} /></div>
          <div className='vs-card vs-fade-up vs-delay-2'><ProductGrid category={"printers"} heading={"Printers"} /></div>
          <div className='vs-card vs-fade-up vs-delay-3'><ProductGrid category={"speakers"} heading={"Bluetooth Speakers"} /></div>
          <div className='vs-card vs-fade-up vs-delay-4'><ProductGrid category={"refrigerator"} heading={"Refrigerators"} /></div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className='py-8 mt-6 vs-fade-up'>
        <FeaturedProductSection heading="Featured Products"/>
      </div>

      {/* Best Selling Products Section */}
      <div className='py-8 vs-fade-up'>
        <BestSellingProductSection heading="Best Selling Products"/>
      </div>

      {/* Third Product Grid Section */}
      <div className='container mx-auto px-4 pt-6 pb-8'>
        <div className='mb-4 vs-fade-up'>
          <h2 className='text-2xl md:text-3xl font-bold text-slate-900 mb-1'>More Categories</h2>
          <p className='text-slate-600 text-sm'>Explore our complete range of electronics</p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='vs-card vs-fade-up vs-delay-1'><ProductGrid category={"processor"} heading={"Processors"} /></div>
          <div className='vs-card vs-fade-up vs-delay-2'><ProductGrid category={"trimmers"} heading={"Trimmers & Grooming"} /></div>
          <div className='vs-card vs-fade-up vs-delay-3'><ProductGrid category={"televisions"} heading={"Smart TVs"} /></div>
          <div className='vs-card vs-fade-up vs-delay-4'><ProductGrid category={"mobiles"} heading={"Smart Phones"} /></div>
        </div>
      </div>

      {/* Spacing after overlapping cards */}
      <div className='pt-4 md:pt-8'></div>

    </div>
  )
}

export default Home
