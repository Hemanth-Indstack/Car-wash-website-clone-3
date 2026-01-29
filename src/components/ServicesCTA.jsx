import { motion } from "framer-motion";
import { fadeLeft } from "../animations/variants";

export default function ServicesCTA() {
  return (
    <section className="bg-gray-100 py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div
          className="rounded-3xl bg-cover bg-center h-[420px]"
          style={{
            backgroundImage:
              "url('https://wallpaperbat.com/img/1089538-the-ultimate-car-wash-guide-2022.jpg')"
          }}
        />

        <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h3 className="text-3xl mb-6">Our Best Services</h3>
          <p className="mb-6 text-gray-600">
            High-quality exterior and interior washing with careful handling.
          </p>
          <a className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full">
            Book Appointment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
