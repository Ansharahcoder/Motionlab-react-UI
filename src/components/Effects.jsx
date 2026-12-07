import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function SpotlightCard({ children, className = '' }) {
  const [point, setPoint] = useState({ x: 50, y: 50 });
  return <div className={`spotlight-card ${className}`} onMouseMove={e => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPoint({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  }} style={{ '--spot-x': `${point.x}%`, '--spot-y': `${point.y}%` }}>{children}</div>;
}

export function GlowButton({ children, onClick }) {
  return <motion.button whileHover={{ scale: 1.045 }} whileTap={{ scale: .97 }} className="glow-button" onClick={onClick}>{children}<ArrowUpRight size={16}/></motion.button>;
}

export function TextReveal({ text }) {
  return <div className="text-reveal">{text.split(' ').map((word, i) => <motion.span key={`${word}-${i}`} initial={{opacity:0,y:24,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{delay:i*.12,duration:.55,ease:[.22,1,.36,1]}}>{word}&nbsp;</motion.span>)}</div>;
}

export function FloatingOrb() {
  return <motion.div className="floating-orb" animate={{ y: [0,-18,0], x: [0,12,0], rotate: [0,12,0], scale: [1,1.06,1] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}><div className="orb-shine"/></motion.div>;
}

export function GradientText({ children, className = '' }) {
  return <span className={`gradient-text ${className}`}>{children}</span>;
}
