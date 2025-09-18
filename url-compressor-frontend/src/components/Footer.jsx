import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-white py-8 z-40 relative
                 animate-gradient-x"
    >
      <div className="container mx-auto px-6 lg:px-14 flex flex-col lg:flex-row lg:justify-between items-center gap-4">
        
        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <h2 className="text-3xl text-black font-bold mb-2">ZapLink</h2>
          <p className="text-black">Simplifying URL shortening for efficient sharing</p>
        </motion.div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 lg:mt-0 text-black"
        >
          &copy; {new Date().getFullYear()} ZapLink. All rights reserved.
        </motion.p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex space-x-6 mt-4 lg:mt-0"
        >
          <a href="#" className="hover:text-blue-300 transition-all duration-300">
            <FaFacebook size={24} />
          </a>
          <a href="#" className="hover:text-sky-300 transition-all duration-300">
            <FaTwitter size={24} />
          </a>
          <a href="#" className="hover:text-pink-300 transition-all duration-300">
            <FaInstagram size={24} />
          </a>
          <a href="#" className="hover:text-blue-200 transition-all duration-300">
            <FaLinkedin size={24} />
          </a>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
