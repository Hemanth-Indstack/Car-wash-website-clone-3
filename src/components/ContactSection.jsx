export default function ContactSection() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">
        <form className="space-y-6">
          <input placeholder="Name" className="w-full border-b p-2" />
          <input placeholder="Email" className="w-full border-b p-2" />
          <textarea placeholder="Message" className="w-full border-b p-2" />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full">
            Send Message
          </button>
        </form>

        <img
          src="https://wallpapers.com/images/hd/lamborghini-foam-car-wash-vm3rwku126utb621.jpg"
          className="rounded-3xl"
        />
      </div>
    </section>
  );
}
