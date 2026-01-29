import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function HeroFAQ() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Blue rounded background shape (base plate) */}
      <div
        className="
          absolute
          left-8
          right-8
          top-12
          h-[360px]
          bg-blue-500
          rounded-[32px]
        "
      />

      {/* Main image */}
      <motion.img
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        src="https://wallpaperbat.com/img/1089501-the-best-type-of-car-wash-to-visit-if-you-want-to-protect-your-paint-job.jpg"
        className="
          relative
          z-10
          mx-auto
          w-[75%]
          h-[460px]
          object-cover
          rounded-[28px]
        "
      />

      {/* Floating title card */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-20
          bg-white
          px-10
          py-7
          rounded-[24px]
          text-center
          shadow-md
        "
      >
        <h1 className="text-[28px] font-semibold leading-none">
          FAQ
        </h1>
      </motion.div>
    </section>
  );
}
