import React from "react";
import { FaLink, FaShareAlt, FaEdit, FaChartLine } from "react-icons/fa";
import { motion } from 'framer-motion';


const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" },
  }),
};

const AboutPage = () => {
  return (
    <div className="lg:px-20 sm:px-10 px-5 min-h-[calc(100vh-64px)] py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="sm:text-4xl text-3xl font-bold italic text-slate-800 mb-4"
          >
            About ZapLink
          </motion.h1>
          
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            custom={2}
            className="text-gray-600 sm:text-lg text-base max-w-2xl mx-auto leading-relaxed"
          >
            ZapLink simplifies URL shortening for efficient sharing. Easily
            generate, manage, and track your shortened links. ZapLink provides
            fast, secure, and reliable redirects with powerful analytics so you
            can focus on what matters most — engaging your audience.
          </motion.p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {[
            {
              icon: <FaLink className="text-blue-500 text-3xl mr-4" />,
              title: "Simple URL Shortening",
              desc: "Create short, memorable URLs in just a few clicks. Our intuitive interface ensures you can start shortening URLs without hassle.",
            },
            {
              icon: <FaShareAlt className="text-green-500 text-3xl mr-4" />,
              title: "Powerful Analytics",
              desc: "Gain insights into link performance with our analytics dashboard. Track clicks, geo data, and referrals to optimize marketing strategies.",
            },
            {
              icon: <FaEdit className="text-purple-500 text-3xl mr-4" />,
              title: "Enhanced Security",
              desc: "All shortened URLs are protected with encryption, ensuring your data remains safe and secure at all times.",
            },
            {
              icon: <FaChartLine className="text-red-500 text-3xl mr-4" />,
              title: "Fast and Reliable",
              desc: "Enjoy lightning-fast redirects and high uptime with our robust infrastructure — ensuring seamless user experiences.",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              custom={i + 3}
              className="flex items-start p-4 rounded-2xl shadow-sm hover:shadow-lg transition-shadow bg-gray-50"
            >
              {feature.icon}
              <div>
                <h2 className="sm:text-2xl font-bold text-slate-800 mb-1">
                  {feature.title}
                </h2>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;