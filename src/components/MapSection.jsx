export default function MapSection() {
  return (
    <section className="h-[450px]">
      <iframe
        className="w-full h-full"
        src="https://maps.google.com/maps?q=Manhattan&t=m&z=12&output=embed"
      />
    </section>
  );
}
