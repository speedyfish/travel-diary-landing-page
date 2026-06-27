// components/FeatureGrid.tsx

import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Track Expenses",
    description: "Keep track of your expenses on the go.",
    imageSrc: "/images/viewTrip.png",
  },
  {
    title: "Upload Images",
    description:
      "You can upload images, add location and description to your expenses.",
    imageSrc: "/images/addExpense.png",
  },
  {
    title: "Nice Charts",
    description: "Know your spending habits with nice charts.",
    imageSrc: "/images/pie.PNG",
  },
  {
    title: "View expenses on map",
    description: "Pin your expenses on the map ",
    imageSrc: "/images/mapExpense.png",
  },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto w-full py-10 bg-blue-100" id="features">
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          w-full
        "
      >
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
            imageSrc={feature.imageSrc}
          />
        ))}
      </div>
    </section>
  );
}
