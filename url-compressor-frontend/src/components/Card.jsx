import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, desc, bgColor }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 120 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`rounded-2xl shadow-md p-5 bg-gradient-to-r ${bgColor}`}
    >
      <h1 className="text-slate-900 text-xl text-center font-bold">{title}</h1>
      <p className="text-slate-700 text-center mt-3">{desc}</p>
    </motion.div>
  );
};

export default Card;