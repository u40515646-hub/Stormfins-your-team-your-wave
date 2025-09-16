import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { X } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (pin?: string) => void;
  title: string;
  message: React.ReactNode;
  requiresPin?: boolean;
  confirmText?: string;
  confirmColor?: string;
}

const MotionButton = motion.button;
const MotionDiv = motion.div;

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  requiresPin = false,
  confirmText = 'Confirm',
  confirmColor = 'bg-red-600',
}) => {
  const [pin, setPin] = useState('');

  const handleConfirm = () => {
    if (requiresPin && !pin) {
        alert("PIN is required for this action.");
        return;
    };
    onConfirm(pin);
    setPin('');
  };
  
  const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  // FIX: Explicitly type variants with `Variants` to fix type inference issue.
  const modalVariants: Variants = {
    hidden: { y: "-50px", opacity: 0, scale: 0.95 },
    visible: { y: "0", opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { y: "50px", opacity: 0, scale: 0.95 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <MotionDiv
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
        >
          <MotionDiv
            variants={modalVariants}
            className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-700 relative shadow-2xl shadow-emerald-500/10"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <MotionButton
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
                aria-label="Close modal"
            >
                <X size={24} />
            </MotionButton>
            <h2 className="text-2xl font-bold storm-gradient-text mb-4">{title}</h2>
            <div className="text-gray-300 mb-6">{message}</div>
            {requiresPin && (
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter Captain PIN to confirm"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
                aria-label="Captain PIN for confirmation"
              />
            )}
            <div className="flex justify-end gap-4">
              <MotionButton
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 font-semibold text-white rounded-lg bg-gray-600 hover:bg-gray-500"
              >
                Cancel
              </MotionButton>
              <MotionButton
                onClick={handleConfirm}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 font-semibold text-white rounded-lg ${confirmColor} hover:opacity-90`}
              >
                {confirmText}
              </MotionButton>
            </div>
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};
