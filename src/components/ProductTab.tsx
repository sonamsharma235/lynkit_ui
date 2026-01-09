import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTabProps {
  product: Product;
  isActive: boolean;
  onClick: () => void;
}

const ProductTab = ({ product, isActive, onClick }: ProductTabProps) => {
  const Icon = product.icon;
  
  return (
    <motion.button
      onClick={onClick}
      className={`product-tab ${isActive ? 'product-tab-active' : 'product-tab-inactive'}`}
      whileHover={{ scale: isActive ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <Icon className="w-5 h-5" />
      <span className="font-semibold whitespace-nowrap">
        {product.name}
        <sup className="text-xs ml-0.5">{product.trademark}</sup>
      </span>
    </motion.button>
  );
};

export default ProductTab;
