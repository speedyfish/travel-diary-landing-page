import FeatureGrid from "@/components/FeatureGrid";
import FeatureList from "@/components/FeatureList";
import ContactForm from "@/components/ContactForm";
import Home from "@/components/Home";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import FeedbackForm from "@/components/FeedbackForm";

export default function HomePage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans ">
      <main className="flex flex-1 w-full flex-col items-center justify-between  bg-purple sm:items-start">
        <Home />
        <FeatureGrid />
        <FeatureList />
        <ContactForm />
        {/* <FeedbackForm /> */}
      </main>
    </div>
  );
}
