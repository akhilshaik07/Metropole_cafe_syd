"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { useState } from "react"

const menuCategories = [
  {
    name: "Coffee & Hot Drinks",
    displayName: "Coffee",
    items: [
      {
        name: "Cappuccino",
        price: "$5.00",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Flat White",
        price: "$5.00",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Latte",
        price: "$5.00",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Espresso",
        price: "$3.50",
        image: "https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Long Black",
        price: "$4.00",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Macchiato",
        price: "$5.00",
        image: "https://images.unsplash.com/photo-1578910781033-f5953596c992?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Mocha",
        price: "$5.50",
        image: "https://images.unsplash.com/photo-1578292688033-c0c5e8b7a3b5?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Hot Chocolate",
        price: "$5.00",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Chai Latte",
        price: "$5.50",
        image: "https://images.unsplash.com/photo-1597318834624-37299b911aee?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Matcha Latte",
        price: "$6.50",
        image: "https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Turmeric Latte",
        price: "$6.50",
        image: "https://images.unsplash.com/photo-1599599810604-69e3a3e8f7b5?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Affogato",
        price: "$6.50",
        image: "https://images.unsplash.com/photo-1599599810778-cc4c14e69d9b?w=800&h=600&fit=crop&q=90",
      },
    ],
  },
  {
    name: "Cold Drinks",
    displayName: "Cold",
    items: [
      {
        name: "Cold Brew",
        price: "$6.45",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Iced Coffee",
        price: "$6.00",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Iced Latte",
        price: "$6.00",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Iced Mocha",
        price: "$6.50",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Freshly Squeezed Orange Juice",
        price: "$6.20",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd1f9b21?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Organic Kombucha",
        price: "$6.20",
        image: "https://images.unsplash.com/photo-1599599810783-8b1a1e5b1e9f?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Coconut Water",
        price: "$6.20",
        image: "https://images.unsplash.com/photo-1599599810883-66f12c8e0fde?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Lemon Lime Bitters",
        price: "$5.50",
        image: "https://images.unsplash.com/photo-1599599810983-66f12e0fdf84?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Tim Tam Thick Shakes",
        price: "$11.20",
        image: "https://images.unsplash.com/photo-1599599811083-66f12e0fdf85?w=800&h=600&fit=crop&q=90",
      },
    ],
  },
  {
    name: "Pastries & Treats",
    displayName: "Pastries",
    items: [
      {
        name: "Almond Croissant",
        price: "$6.95",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561073?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Chocolate Croissant",
        price: "$5.95",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Fresh Croissant",
        price: "$4.95",
        image: "https://images.unsplash.com/photo-1585518419759-e4b3b9c1f7c5?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Nutella Cronut",
        price: "$5.95",
        image: "https://images.unsplash.com/photo-1592080191581-b9ed83a59f7f?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Raisin Snail",
        price: "$5.95",
        image: "https://images.unsplash.com/photo-1603046891726-36bfd957e2af?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Apple Danish",
        price: "$5.95",
        image: "https://images.unsplash.com/photo-1585606250913-11f6d4f2e0f1?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Caramel Slice",
        price: "$4.80",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Chocolate Brownie",
        price: "$4.90",
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Muffins",
        price: "$5.45",
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&h=600&fit=crop&q=90",
      },
    ],
  },
  {
    name: "Breakfast",
    displayName: "Breakfast",
    items: [
      {
        name: "Brekky Wrap",
        price: "$8.95",
        image: "https://images.unsplash.com/photo-1528735602780-cf4ee702583e?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Loaded Croissant",
        price: "$8.95",
        image: "https://images.unsplash.com/photo-1585419967236-14520070d1ef?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Victoria's French Toast",
        price: "$15.90",
        image: "https://images.unsplash.com/photo-1496521821757-a1efb6729352?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Power Porridge",
        price: "$11.90",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Spinach & Mushroom Omelette",
        price: "$14.90",
        image: "https://images.unsplash.com/photo-1589985643862-d1faa5a1e8a2?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Banana Waffles",
        price: "$14.95",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Bacon & Maple Pancakes",
        price: "$12.95",
        image: "https://images.unsplash.com/photo-1506619216547-f1ef5ff89a51?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Maple & Strawberry Pancakes",
        price: "$12.95",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Mixed Berries Yogurt Cup",
        price: "$8.95",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291840?w=800&h=600&fit=crop&q=90",
      },
    ],
  },
  {
    name: "Sandwiches & Paninis",
    displayName: "Sandwiches",
    items: [
      {
        name: "Chicken Club Metro Panini",
        price: "$12.95",
        image: "https://images.unsplash.com/photo-1556657741-c92b3da0f080?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Neptune Panini",
        price: "$12.95",
        image: "https://images.unsplash.com/photo-1549692520-acc6ff32e0eb?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Italiano Panini",
        price: "$12.95",
        image: "https://images.unsplash.com/photo-1559797635-0f4b5f0541b2?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "HCT Sandwich",
        price: "$9.95",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Turkey Wrap",
        price: "$10.95",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Chicken Schnitty Wrap",
        price: "$10.95",
        image: "https://images.unsplash.com/photo-1528735602780-cf4ee702583e?w=800&h=600&fit=crop&q=90",
      },
    ],
  },
  {
    name: "Salads",
    displayName: "Salads",
    items: [
      {
        name: "Edamame Freekah & Kale",
        price: "$13.95",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Kale & Quinoa Salad",
        price: "$13.95",
        image: "https://images.unsplash.com/photo-1505576399279-565b52ba2c16?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Coleslaw Deluxe",
        price: "$9.95",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Middle Eastern Salad",
        price: "$12.95",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&q=90",
      },
      {
        name: "Cyprus Grains Salad",
        price: "$13.95",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&q=90",
      },
    ],
  },
]

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-background">
        {/* Header with gradient */}
        <section className="py-20 premium-gradient gradient-animate">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl font-serif font-bold text-primary mb-4"
            >
              Our Menu
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-foreground/70 text-balance"
            >
              Expertly crafted beverages and carefully curated food selections
            </motion.p>
          </div>
        </section>

        {/* Menu Content */}
        <section className="py-20 accent-gradient gradient-animate-slow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Tabs - Replaced emojis with category display names */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-12 justify-center"
            >
              {menuCategories.map((category, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveCategory(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-full font-semibold transition-all ${
                    activeCategory === index
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-border"
                  }`}
                >
                  {category.displayName}
                </motion.button>
              ))}
            </motion.div>

            {/* Menu Items - Added 4K images inside menu item boxes */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {menuCategories[activeCategory].items.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="group bg-card rounded-lg overflow-hidden border border-border hover:border-accent transition-all cursor-pointer h-full flex flex-col"
                >
                  <div className="relative h-40 overflow-hidden bg-muted">
                    <motion.img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop&q=90"
                      }}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                        {item.name}
                      </h3>
                      <div className="h-0.5 w-6 bg-accent/50 group-hover:bg-accent transition-all" />
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-lg font-serif font-bold text-primary">{item.price}</span>
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        className="px-3 py-1.5 text-sm bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors"
                      >
                        Order
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
