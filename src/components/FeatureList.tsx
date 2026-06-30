import { FEATURES } from "@/constants/features";

const FeatureList = () => {
  return (
    <section className="py-20  mx-auto ">
      <div className="container px-8 ">
        <h2 className="heading-1 text-center mb-12">
          Why You&apos;ll Love Travel Diary
        </h2>

        <div className="max-w-2xl mx-auto space-y-6">
          {FEATURES.map((feature) => (
            <div key={feature} className="flex items-start gap-4">
              <span className="text-green-500 text-xl">✓</span>
              <p className="text-lg">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureList;
