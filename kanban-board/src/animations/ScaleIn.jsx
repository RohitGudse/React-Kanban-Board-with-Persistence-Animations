import { motion } from "framer-motion";

export default function ScaleIn({ children }) {
  return (
    <motion.div initial={{scale:0.8}} animate={{scale:1}}>
      {children}
    </motion.div>
  );
}
