// The whole site is this one page. Sections appear in the order listed below;
// move a line up or down to reorder them, or delete it to hide a section.

import { CartProvider } from "@/components/CartProvider";
import { MotionRoot } from "@/components/MotionRoot";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { Story } from "@/components/Story";
import { Process } from "@/components/Process";
import { Guide } from "@/components/Guide";
import { QuoteBanner } from "@/components/QuoteBanner";
import { Recipe } from "@/components/Recipe";
import { Gallery } from "@/components/Gallery";
import { OrderForm } from "@/components/order/OrderForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function Home() {
  return (
    <CartProvider>
      <MotionRoot>
        <Navbar />
        <main>
          <Hero />
          <Products />
          <Story />
          <Process />
          <Guide />
          <QuoteBanner />
          <Recipe />
          <Gallery />
          <OrderForm />
          <FAQ />
        </main>
        <Footer />
        <FloatingActions />
      </MotionRoot>
    </CartProvider>
  );
}
