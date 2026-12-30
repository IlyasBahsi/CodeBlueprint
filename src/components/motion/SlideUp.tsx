"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type SlideUpProps = Omit<
  HTMLMotionProps<"div">,
  "animate" | "initial" | "transition" | "viewport" | "whileInView"
> & {
  delay?: number;
};

export function SlideUp({ delay = 0, ...props }: SlideUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, delay, ease: "easeOut" }}
      {...props}
    />
  );
}
