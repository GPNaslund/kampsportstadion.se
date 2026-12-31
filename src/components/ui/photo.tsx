/** A club photo in the narrow column. The grid photos are only 500 px wide. */
export default function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={500}
      height={500}
      loading="lazy"
      className="mt-6 w-full max-w-[400px] aspect-square object-cover grayscale contrast-[1.1]"
    />
  );
}
