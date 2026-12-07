import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

const menu = [

  { name: "Espresso", price: 60 },
  { name: "Americano", price: 65 },
  { name: "Cold Brew", price: 75 },
  { name: "Latte", price: 75 },
  { name: "Cappuccino", price: 75 },
  { name: "Mocha", price: 80 },
  { name: "Caramel Macchiato", price: 85 },
  { name: "Matcha Latte", price: 85 },
  { name: "Hojicha Latte", price: 85 },

];

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <Navbar shopName="Brew Corner" />
      <Hero title="Brew Corner" owner="ชลถัทร นาคดี" />
      <MenuSection title="เมนูแนะนำ" items={menu} />
      <Footer owner="ชลภัทร นาคดี" />
    </div>
  );
}
