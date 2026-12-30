"use client";

import { Children, isValidElement, type ReactNode } from "react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

type StaggerContainerProps = Omit<
  HTMLMotionProps<"div">,
  "animate" | "initial" | "transition" | "variants" | "viewport" | "whileInView"
> & {
  children: ReactNode;
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: "easeOut" },
  },
};

export function StaggerContainer({
  children,
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={containerVariants}
      {...props}
    >
      {Children.map(children, (child, index) => (
        <motion.div
          key={isValidElement(child) && child.key ? child.key : index}
          variants={itemVariants}
          className="h-full"
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
