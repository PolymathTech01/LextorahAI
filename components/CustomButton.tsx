'use client';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface CustomButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const CustomButton = ({ children, className, onClick }: CustomButtonProps) => {
  const [ripples, setRipples] = useState<
    { x: number; y: number; id: number }[]
  >([]);

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
    }, 600);

    // Call the passed onClick handler if it exists
    onClick?.(e);
  };

  return (
    <Button
      onClick={handleRipple}
      className={cn(
        'bg-secondary cursor-pointer text-sm font-medium rounded-md relative overflow-hidden',
        className,
      )}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className='absolute rounded-full bg-white'
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 20,
            height: 20,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </Button>
  );
};

export default CustomButton;
