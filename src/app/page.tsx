"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { DollarSign, Leaf, ShoppingCart } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="ExpiryTracker"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Smart Expiry Tracker"
      description="Never let your food go to waste again. Scan or manually enter items and receive smart reminders before they expire. We even suggest recipes!"
      buttons={[
        {
          text: "Get Started",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/futuristic-kitchen-interior-design_23-2151821338.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Built for a Sustainable Home"
      description={[
        "Our mission is to help households reduce food waste through intuitive tracking.",
        "By knowing exactly what is in your pantry and when it expires, you can plan better and save money.",
        "Our smart features analyze your items and provide creative ways to use them before they go bad.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Automated Expiry Alerts",
          description: "Get notified on your phone before items reach their expiration date.",
          imageSrc: "http://img.b2bpic.net/free-photo/returning-item-online_23-2151952966.jpg",
        },
        {
          title: "Waste Reduction Insights",
          description: "Track how much waste you save over time with beautiful, actionable reports.",
          imageSrc: "http://img.b2bpic.net/free-photo/table-with-vegetables-tablet_1112-350.jpg",
        },
        {
          title: "Smart Recipe Suggestions",
          description: "AI-powered recipes based on ingredients you have right now.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-food-blogger-streaming-home_23-2148771596.jpg",
        },
      ]}
      title="Smart Features for Smarter Kitchens"
      description="Powerful tools to keep your inventory fresh and your waste low."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Waste Reduced",
          value: "45%",
          icon: Leaf,
        },
        {
          id: "m2",
          title: "Money Saved",
          value: "$1.2k",
          icon: DollarSign,
        },
        {
          id: "m3",
          title: "Items Tracked",
          value: "15k+",
          icon: ShoppingCart,
        },
      ]}
      title="The Impact of Smart Tracking"
      description="Quantifiable progress towards a zero-waste home."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="This app completely changed how I shop. I save so much money by simply using what I already have!"
      rating={5}
      author="Sarah Johnson"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/shot-beautiful-young-businesswoman-wearing-blue-chiffon-shirt-while-standing-with-folded-arms-black-wall_158595-6868.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-handsome-confident-middleaged-man-gray-sweater-showing-thumbsup-approval-recommendi_1258-129203.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-woman-student-showing-thumbs-up-approval-recommending-store-standing-beige-background_1258-301148.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-african-american-girl-sitting-cafe_1262-3083.jpg",
          alt: "User 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "EcoTech Solutions",
        "Food Innovators",
        "Sustainability AI",
        "Kitchen Smart",
        "Green Metrics",
        "Fresh Supply",
        "Grocery App",
      ]}
      title="Trusted by Eco-Conscious Partners"
      description="We are proud to work with leading sustainability initiatives."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How do I scan items?",
          content: "Just use the camera feature in our mobile app to scan barcodes of your items.",
        },
        {
          id: "f2",
          title: "Can it suggest recipes?",
          content: "Yes, our smart analysis engine generates recipes based on the items expiring soon.",
        },
        {
          id: "f3",
          title: "Is the app free?",
          content: "Basic features are free, with a pro version available for advanced metrics.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/elderly-person-using-digital-device_23-2149212021.jpg"
      mediaAnimation="opacity"
      title="Common Questions"
      description="Find answers to help you get started with the Expiry Tracker."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      title="Tips for a Greener Kitchen"
      description="Insights and articles on sustainability and food management."
      blogs={[
        {
          id: "b1",
          category: "Tips",
          title: "5 Ways to Stop Food Waste",
          excerpt: "Easy changes for your kitchen routine.",
          imageSrc: "http://img.b2bpic.net/free-photo/various-fresh-green-vegetables-white-background-broccoli-celery-avocado-zucchini-kale-parsley-hot-pepper-lettuce-leaves-healthy-vegetarian-food-concept-background_127032-2900.jpg",
          authorName: "Jane Doe",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-woman-business-embrace-confidence-posing-beauty-black-african-american-isolated-gray-background_640221-39.jpg",
          date: "Oct 2023",
        },
        {
          id: "b2",
          category: "Cooking",
          title: "Using Scraps Creatively",
          excerpt: "Recipes you didn't know you could make.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-tomatoes-other-vegetables-with-garlic-crusher-wooden-background_141793-5474.jpg",
          authorName: "John Smith",
          authorAvatar: "http://img.b2bpic.net/free-photo/smiling-confident-business-woman-winking-showing-okay-ok-sign-excellent-no-problem-gesture-standing-white-background_1258-122187.jpg",
          date: "Sep 2023",
        },
        {
          id: "b3",
          category: "News",
          title: "The Future of Sustainability",
          excerpt: "Tech innovations to watch out for.",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-circular-economy-infographic-template_23-2149202290.jpg",
          authorName: "Alex Lee",
          authorAvatar: "http://img.b2bpic.net/free-photo/handsome-youngster-with-folded-arms-dusk_23-2148203732.jpg",
          date: "Aug 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "canvas-reveal",
      }}
      text="Ready to reduce your waste and save money? Join us today."
      buttons={[
        {
          text: "Get In Touch",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      logoText="ExpiryTracker"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
