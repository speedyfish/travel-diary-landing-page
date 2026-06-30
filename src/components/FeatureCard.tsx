// components/FeatureCard.tsx

import Image from "next/image";

interface FeatureCardProps {
  title: string;
  description: string;
  imageSrc: string;
}

export default function FeatureCard({
  title,
  description,
  imageSrc,
}: FeatureCardProps) {
  return (
    <div className="flex flex-col overflow-hidden w-full md:items-center items-start">
      <div className="py-6 px-8 flex-1">
        <h3 className="text-xl font-semibold">{title}</h3>

        <p className="mt-2 text-lightGrey">{description}</p>
      </div>

      <div className="relative w-full h-96 bg-background">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    </div>
  );
}
