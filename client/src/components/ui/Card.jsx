import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = false, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={hover ? { y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" } : {}}
            transition={{ duration: 0.3 }}
            className={`bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
