import { motion } from "framer-motion";

export default function DragWrapper({ children }) {
  return (
    <motion.div drag dragConstraints={{ left:0, right:0, top:0, bottom:0 }}>
      {children}
    </motion.div>
  );
}
