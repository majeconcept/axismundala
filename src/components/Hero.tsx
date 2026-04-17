import Image from "next/image";

type Props = {
  title: string;
  subtitle?: string;
  image?: string;
};

export default function Hero({ title, subtitle, image }: Props) {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] min-h-[400px] overflow-hidden">
      {image && (
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
        <h1 className="font-serif text-5xl md:text-7xl font-light tracking-wide">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-sans text-base md:text-lg tracking-widest uppercase opacity-90">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
