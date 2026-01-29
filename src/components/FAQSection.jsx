import { useState } from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

const data = [
  "How often should I wash my car?",
  "What vehicles do you service?",
  "Is it safe for convertibles?",
  "Do you clean interiors?",
  "Can I stay inside?"
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1.3fr_1fr] gap-20">
        <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {data.map((q, i) => (
            <div key={i} className="border-t py-6">
              <button
                onClick={() => setOpen(i)}
                className="flex justify-between w-full text-left text-lg"
              >
                {q}
                <span>{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <p className="mt-4 text-gray-600">
                  Professional car wash service explanation text that mirrors the original intent and spacing.
                </p>
              )}
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl bg-cover bg-center min-h-[520px]"
          style={{
            backgroundImage:
              "url('https://tse4.mm.bing.net/th/id/OIP.O32xzJUCGPwr7WE6kIptAAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3')"
          }}
        />
      </div>
    </section>
  );
}
