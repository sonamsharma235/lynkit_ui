import { motion } from "framer-motion";

const AnnouncementBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="fixed top-20 left-0 right-0 z-40 flex justify-center"
    >
      <a
        href="#news"
        className="text-foreground text-sm md:text-base font-medium underline underline-offset-4 decoration-primary hover:text-primary transition-colors duration-300 text-center px-4"
      >
        "Lynkit Secures Second Patent for Route and Load Optimisation Solution"
      </a>
    </motion.div>
  );
};

export default AnnouncementBar;
