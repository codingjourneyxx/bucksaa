"use client"

import { useEffect, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { User, ShoppingCart, Search, Heart, Shuffle, Shield, Leaf, Magnet, Gift, Truck, Sparkles, Facebook, Instagram, Youtube } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Lenis from "lenis"

export default function Home() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  // Smooth scroll setup
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  const images = [
    "https://bucksaa.com/wp-content/uploads/2022/09/Add-a-heading-scaled.png",
    "https://bucksaa.com/wp-content/uploads/2022/09/Add-a-heading-6-scaled.png",
  ]

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  const menuItems = [
    "Clearance Sale",
    "Cases",
    "Bags",
    "Charging Solutions",
    "Cables",
    "Accessories",
  ]

  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <div className="h-[30px] bg-[#8B4513] flex items-center justify-center px-6 w-full">
        <p className="text-[10px] tracking-wider text-white font-bold text-center uppercase">
          Welcome to TechHub Electronics - Your One-Stop Shop for Latest Gadgets & Accessories | Free Shipping on Orders Over $50
        </p>
      </div>

      {/* Header */}
      <header className="h-16 bg-white border-b border-gray-200 px-6 w-full sticky top-0 z-40 transition-all duration-300 ease-in-out shadow-xs">
        <div className="h-full w-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://bucksaa.com/wp-content/uploads/2025/07/site-logo.png" 
              alt="Bucksaa" 
              className="h-12 w-auto"
            />
          </div>

          {/* Menu */}
          <nav className="hidden lg:flex items-center gap-6">
            {menuItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-bold uppercase text-gray-700 hover:text-[#8B4513] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Profile"
            >
              <User className="w-5 h-5 text-gray-700" />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Image Slider */}
      <div className="relative h-screen">
        <Carousel
          setApi={setApi}
          className="w-full h-full"
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnInteraction: false,
            }),
          ]}
        >
          <CarouselContent className="h-screen">
            {images.map((image, index) => (
              <CarouselItem key={index} className="h-screen cursor-pointer">
                <div className="relative h-full w-full">
                  <img
                    src={image}
                    alt={`Electronics ${index + 1}`}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                  <div className="absolute inset-0 " />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Pagination Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`h-2 rounded-full transition-all ${
                  current === index + 1
                    ? "w-8 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </Carousel>
      </div>

      {/* Categories Section */}
      <section className="py-12 px-6 bg-white">
        <div className="mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
            {[
              { name: "Cables", image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=400&fit=crop" },
              { name: "Cases", image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop" },
              { name: "Charms", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop" },
              { name: "Chest Bag", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop" },
              { name: "Phone Bag", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop" },
              { name: "Phone Grips", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop" },
              { name: "Power Banks", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop" },
            ].map((category) => (
              <div
                key={category.name}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div 
                  className="w-48 h-48 rounded-full flex items-center justify-center text-white font-semibold text-center px-6 group-hover:scale-110 transition-all duration-300 ease-in-out shadow-lg group-hover:shadow-2xl relative overflow-hidden"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${category.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <span className="relative z-10 text-base leading-tight transition-all duration-300">{category.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-full mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-[#8B4513] uppercase">Best Sellers</h2>
            <button className="px-6 py-2 border-2 border-[#8B4513] text-[#8B4513] font-semibold rounded-md hover:bg-[#8B4513] hover:text-white transition-colors">
              View All
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 1,
                name: "Bucksaa Purple & White Bathe Kitten MagSafe Phone Case Cover for iPhone 15 Pro",
                model: "iPhone 15 Pro",
                price: 649.00,
                inStock: true,
                image: "https://bucksaa.com/wp-content/uploads/2025/04/91_PhotoGrid-scaled.jpeg",
              },
              {
                id: 2,
                name: "Bucksaa Black Leather MagSafe Phone Case Cover for iPhone 15 Pro",
                model: "iPhone 15 Pro",
                price: 799.00,
                inStock: true,
                image: "https://bucksaa.com/wp-content/uploads/2025/04/91_PhotoGrid-scaled.jpeg",
              },
              {
                id: 3,
                name: "Bucksaa Clear Transparent MagSafe Phone Case Cover for iPhone 15 Pro",
                model: "iPhone 15 Pro",
                price: 549.00,
                inStock: true,
                image: "https://bucksaa.com/wp-content/uploads/2025/04/91_PhotoGrid-scaled.jpeg",
              },
              {
                id: 4,
                name: "Bucksaa Silicone MagSafe Phone Case Cover for iPhone 15 Pro",
                model: "iPhone 15 Pro",
                price: 699.00,
                inStock: true,
                image: "https://bucksaa.com/wp-content/uploads/2025/04/91_PhotoGrid-scaled.jpeg",
              },
            ].map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-sm overflow-hidden group"
              >
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Action Icons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                      <Shuffle className="w-5 h-5 text-gray-700" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors group/heart">
                      <Heart className="w-5 h-5 text-gray-700 group-hover/heart:text-red-500 transition-colors" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="">
                  <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2 min-h-[40px]">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{product.model}</p>
                  
                  {/* Stock Status and Price */}
                  <div className="flex items-center justify-between mb-4">
                    {product.inStock && (
                      <div className="flex items-center gap-1">
                        <span className="text-green-600 text-sm">✓</span>
                        <span className="text-sm text-green-600">In stock</span>
                      </div>
                    )}
                    <p className="text-xl font-bold text-gray-900">
                      ₹{product.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Add to Cart Button */}
                  <button className="w-full bg-[#8B4513] text-white py-3 rounded-md font-semibold hover:bg-[#6d3410] transition-colors uppercase text-sm">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Your Comfort Section */}
      <section className="py-20 px-6 bg-white relative overflow-hidden border-t-[6px] border-b-[6px] border-[#8B4513]">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
        
        <div className="max-w-full mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#8B4513] bg-[#8B4513]/10 px-4 py-2 rounded-full">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">For Your Comfort</h2>
          </div>
          
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Level 5 Anti-Yellowing",
                subtitle: "Crystal clear protection",
                description: "Stay crystal clear with advanced anti-yellowing tech for long-lasting transparency.",
              },
              {
                icon: <Leaf className="w-6 h-6" />,
                title: "Eco-Friendly Build",
                subtitle: "Sustainable materials",
                description: "Made from premium, sustainable materials — stylish, safe, and planet-friendly.",
              },
              {
                icon: <Magnet className="w-6 h-6" />,
                title: "Strong MagSafe Grip",
                subtitle: "Ultra-strong magnets",
                description: "Powered by ultra-strong N52 magnets for secure MagSafe charging and accessories.",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "100% Secure Checkout",
                subtitle: "Safe & encrypted",
                description: "Shop confidently with our 100% secure checkout.",
              },
              {
                icon: <Gift className="w-6 h-6" />,
                title: "New Customer Offers",
                subtitle: "10% off first order",
                description: "Enjoy a 10% discount on your first order with promo code FIRST10",
              },
              {
                icon: <Truck className="w-6 h-6" />,
                title: "Free Standard Delivery",
                subtitle: "No minimum order",
                description: "Get free delivery on all orders",
              },
            ].map((feature, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card 
                  className="group relative bg-white border border-gray-100 hover:border-[#8B4513]/20 transition-all duration-500 hover:shadow-xl overflow-hidden h-full py-4"
                >
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B4513]/0 via-[#8B4513]/0 to-[#8B4513]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <CardHeader className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B4513]/10 to-[#8B4513]/5 flex items-center justify-center text-[#8B4513] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                        {feature.icon}
                      </div>
                      <div className="flex-1 pt-1">
                        <CardTitle className="text-base font-semibold text-gray-900 mb-1 group-hover:text-[#8B4513] transition-colors duration-300">
                          {feature.title}
                        </CardTitle>
                        <p className="text-xs text-[#8B4513]/70 font-medium">
                          {feature.subtitle}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="relative pt-0">
                    <CardDescription className="text-sm text-gray-600 leading-relaxed font-light">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#8B4513] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </Card>
              </CarouselItem>
            ))}
            </CarouselContent>
            <div className="flex justify-between items-center gap-4 mt-8">
              <CarouselPrevious className="relative static" />
              <CarouselNext className="relative static" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#8B4513] text-white">
        <div className="max-w-full mx-auto px-6 py-4">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="https://bucksaa.com/wp-content/uploads/2025/04/2.png" 
                alt="Bucksaa" 
                className="h-10 w-auto brightness-0 invert"
              />
            </div>

            {/* Footer Links */}
            <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <a href="#" className="hover:text-white/80 transition-colors uppercase font-medium">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white/80 transition-colors uppercase font-medium">
                Terms & Conditions
              </a>
              <a href="#" className="hover:text-white/80 transition-colors uppercase font-medium">
                Shipping Policy
              </a>
              <a href="#" className="hover:text-white/80 transition-colors uppercase font-medium">
                Refund and Returns Policy
              </a>
              <a href="#" className="hover:text-white/80 transition-colors uppercase font-medium">
                Cancellation Policy
              </a>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#8B4513] hover:bg-white/90 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#8B4513] hover:bg-white/90 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#8B4513] hover:bg-white/90 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/20 pt-6 text-center">
            <p className="text-sm text-white/90">
              ©2025 Copyright All Rights Reserved by Bucksaa
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
