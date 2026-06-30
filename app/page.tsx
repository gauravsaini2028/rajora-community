import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CommunityCard from "@/components/CommunityCard";
import PostCard from "@/components/PostCard";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CommunityCard />
      <PostCard />
      <Footer />
    </>
  );
}