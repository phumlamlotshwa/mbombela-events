import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

// Shows a warm sand block until a photo is added for the event.
export default function EventImage({ src, alt, sizes, className = "", eager }: Props) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="object-cover"
        />
      )}
    </div>
  );
}
