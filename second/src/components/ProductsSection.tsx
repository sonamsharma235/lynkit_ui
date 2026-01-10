import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductTab from "./ProductTab";
import ProductCard from "./ProductCard";

const ProductsSection = () => {
  const [activeProduct, setActiveProduct] = useState(products[0].id);
  const [isPaused, setIsPaused] = useState(false);

  const nextProduct = useCallback(() => {
    const currentIndex = products.findIndex((p) => p.id === activeProduct);
    const nextIndex = (currentIndex + 1) % products.length;
    setActiveProduct(products[nextIndex].id);
  }, [activeProduct]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextProduct, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextProduct]);

  const handleTabClick = (productId: string) => {
    setActiveProduct(productId);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000); // Resume after 8s of inactivity
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="title-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            Our Products
          </h2>
          <div className="mt-4 w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Product Tabs - Scrollable on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8 md:mb-12"
        >
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
              >
                <ProductTab
                  product={product}
                  isActive={activeProduct === product.id}
                  onClick={() => handleTabClick(product.id)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Active Product Card */}
        <div className="min-h-[500px]">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isActive={activeProduct === product.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
