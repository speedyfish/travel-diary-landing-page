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
    <div className="flex flex-col overflow-hidden bg-white w-full items-center">
      <div className="p-6 flex-1">
        <h3 className="text-xl font-semibold">{title}</h3>

        <p className="mt-2 text-gray-600">{description}</p>
      </div>

      <div className="relative w-full h-96 bg-background">
        <Image src={imageSrc} alt={title} fill className="object-contain" />
      </div>
    </div>
  );
}
