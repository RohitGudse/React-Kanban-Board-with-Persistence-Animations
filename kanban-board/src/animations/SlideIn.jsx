import { motion } from "framer-motion";

export default function SlideIn({ children }) {
  return (
    <motion.div initial={{x:-50,opacity:0}} animate={{x:0,opacity:1}}>
      {children}
    </motion.div>
  );
}
