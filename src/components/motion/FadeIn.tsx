"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type FadeInProps = Omit<
  HTMLMotionProps<"div">,
  "animate" | "initial" | "transition" | "viewport" | "whileInView"
> & {
  delay?: number;
};

export function FadeIn({ delay = 0, ...props }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      {...props}
    />
  );
}
