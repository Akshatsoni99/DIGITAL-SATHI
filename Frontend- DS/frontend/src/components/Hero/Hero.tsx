import Button from "../ui/button";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center text-center min-h-[85vh] px-6"
    >
      <h1 className="text-7xl font-black text-white">Digital Saathi</h1>

      <p className="text-gray-400 mt-6 text-xl max-w-2xl">
        Your AI-powered digital companion for government services, documents,
        schemes and everyday citizen needs.
      </p>

      <div className="mt-10">
        <Button>Get Started</Button>
      </div>
    </section>
  );
}
