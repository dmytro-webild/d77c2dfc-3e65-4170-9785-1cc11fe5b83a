"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Qatmah"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="طعم لا يقاوم، وجودة تليق بك"
      description="أفضل كريب وبيتزا في بلبيس، بلمسة احترافية وسرعة في التوصيل تضمن لك استمتاعك بكل قطعة."
      testimonials={[
        {
          name: "Amr Sultan",
          handle: "@amrsultan",
          testimonial: "ممتاز جودة وسرعة في التوصيل وطعم جميل",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-romantic-table-setting-with-copy-space_23-2148243806.jpg?_wi=1",
          imageAlt: "delicious crepe food photography",
        },
        {
          name: "فارس حسن",
          handle: "@fares",
          testimonial: "المكان زحمه وده دليل انهم كويسين فعلا",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/from-frame-near-pizza-ingredients_23-2147772079.jpg?_wi=1",
          imageAlt: "delicious crepe food photography",
        },
        {
          name: "Ahmed Rashed",
          handle: "@ahmed",
          testimonial: "الأكل طعمه جميل والناس معاملتها كويسه",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006709.jpg?_wi=1",
          imageAlt: "delicious crepe food photography",
        },
        {
          name: "Osama Abou Zaid",
          handle: "@osama",
          testimonial: "ما يميزه تنوع الأكل",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-photo-bowl-with-salad-smoothie_23-2149277979.jpg?_wi=1",
          imageAlt: "delicious crepe food photography",
        },
        {
          name: "Ibrahim Mahmoud",
          handle: "@ibrahim",
          testimonial: "مطعم متخصص في عمل الكريبات والبيتزا",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-eating-restaurant_23-2148395390.jpg?_wi=1",
          imageAlt: "delicious crepe food photography",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-romantic-table-setting-with-copy-space_23-2148243806.jpg?_wi=2"
      imageAlt="Qatmah delicious crepe"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/delicious-pizza-arrangement-high-angle_23-2149325319.jpg",
          alt: "happy customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/delicious-pizza-party_23-2151309471.jpg",
          alt: "happy customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-fresh-mellow-grapes-with-white-cheese-eggplant-rolls-dark-surface-food-meal-milk-fruits_140725-118092.jpg",
          alt: "happy customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-delicious-little-cake-with-coconut-candies-dark-grey-background-cake-dessert-biscuit-pie-cookie-tea_140725-117803.jpg",
          alt: "happy customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/grilled-beef-meat-steak-with-french-fries-sauce-fresh-vegetable_74190-9938.jpg",
          alt: "happy customer 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "طازج يومياً",
        },
        {
          type: "text",
          text: "توصيل سريع",
        },
        {
          type: "text",
          text: "مكونات فاخرة",
        },
        {
          type: "text",
          text: "أفضل سعر",
        },
        {
          type: "text",
          text: "خدمة مميزة",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="ليش مطعم قطمه؟"
      description="نحن ملتزمون بتقديم أعلى معايير النظافة والجودة. خلطاتنا السرية وسرعة التحضير جعلتنا الخيار الأول لمحبي الكريب والبيتزا في المنطقة. دليفري سريع يوصلك طلبك ساخن وطازج."
      imageSrc="http://img.b2bpic.net/free-photo/from-frame-near-pizza-ingredients_23-2147772079.jpg?_wi=2"
      imageAlt="Our fresh ingredients"
    />
  </div>

  <div id="menu" data-section="menu">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "كريب",
          title: "كريب متنوع",
          subtitle: "كل النكهات",
          description: "كريب هش بحشوات غنية ومتنوعة ترضي ذوقك.",
          imageSrc: "http://img.b2bpic.net/free-photo/pepperoni-pizza-wooden-board-with-sauces-plate-hand-sanitizer-mask-around_114579-78305.jpg",
          imageAlt: "Crepe",
        },
        {
          tag: "بيتزا",
          title: "بيتزا قطمه",
          subtitle: "عجينة هشة",
          description: "بيتزا محضرة بعجينة سرية وطازجة ومكونات فاخرة.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-eggplant-rolls-cooked-dish-with-potatoes-bread-seasonings-dark-background-dish-cooking-food-potato-fry-bake_140725-116112.jpg",
          imageAlt: "Pizza",
        },
        {
          tag: "توصيل",
          title: "أسرع دليفري",
          subtitle: "يصلك ساخن",
          description: "خدمة توصيل سريعة تضمن وصول طلبك ساخن في أسرع وقت.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-delicious-food-table_23-2149139525.jpg",
          imageAlt: "Delivery",
        },
      ]}
      title="قائمتنا المميزة"
      description="تنوع يرضي جميع الأذواق، محضرة طازجة يومياً."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "ممتاز",
          quote: "سرعة في التوصيل وطعم جميل",
          name: "Amr Sultan",
          role: "عميل مميز",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006709.jpg?_wi=2",
        },
        {
          id: "2",
          title: "مزدحم للسبب",
          quote: "المكان زحمه وده دليل انهم كويسين فعلا",
          name: "فارس حسن",
          role: "مرشد محلي",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-photo-bowl-with-salad-smoothie_23-2149277979.jpg?_wi=2",
        },
        {
          id: "3",
          title: "طعم جميل",
          quote: "الأكل طعمه جميل والناس معاملتها كويسه",
          name: "Ahmed Rashed",
          role: "مرشد محلي",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-eating-restaurant_23-2148395390.jpg?_wi=2",
        },
        {
          id: "4",
          title: "تنوع",
          quote: "ما يميزه تنوع الأكل",
          name: "Osama Abou Zaid",
          role: "عميل مميز",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-multiethnic-people-dining-room-celebrating-winter-holiday-with-traditional-home-cooked-food-happy-festive-family-enjoying-christmas-dinner-home-while-eating-together-handheld-shot_482257-48674.jpg",
        },
        {
          id: "5",
          title: "متخصص",
          quote: "المطعم متخصص في عمل الكريبات والبيتزا",
          name: "Ibrahim Mahmoud",
          role: "مرشد محلي",
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-woman-casual-peach-sweater-isolated-green-olive-wall-with-pink-donut-happy-copy-space_343596-5209.jpg",
        },
      ]}
      title="آراء عملائنا"
      description="فخورون بثقتكم بنا وبتقييماتكم التي تحفزنا لتقديم الأفضل."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "كيف يمكنني الطلب؟",
          content: "يمكنك الطلب مباشرة عبر الاتصال بنا أو من خلال تطبيقات التوصيل المعتمدة.",
        },
        {
          id: "2",
          title: "هل التوصيل متاح لجميع المناطق؟",
          content: "نعم، نغطي معظم المناطق في بلبيس مع ضمان السرعة.",
        },
        {
          id: "3",
          title: "هل يتوفر مكان للجلوس؟",
          content: "نركز حالياً على خدمة التوصيل والطلبات الخارجية لضمان أفضل خدمة.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/dinning-room-with-stools_1203-759.jpg"
      title="أسئلة شائعة"
      description="كل ما تود معرفته عن خدماتنا."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="تواصل معنا"
      title="اطلب وجبتك المفضلة الآن"
      description="سجل بريدك الإلكتروني للحصول على أحدث العروض والخصومات من مطعم قطمه."
      imageSrc="http://img.b2bpic.net/free-photo/front-view-delicious-thanksgiving-meal_23-2148629541.jpg"
      mediaAnimation="slide-up"
      inputPlaceholder="أدخل بريدك الإلكتروني"
      buttonText="اشترك الآن"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "القائمة",
          items: [
            {
              label: "الرئيسية",
              href: "#home",
            },
            {
              label: "القائمة",
              href: "#menu",
            },
            {
              label: "الآراء",
              href: "#reviews",
            },
          ],
        },
        {
          title: "تواصل",
          items: [
            {
              label: "اتصل بنا",
              href: "#contact",
            },
            {
              label: "الفيسبوك",
              href: "#",
            },
            {
              label: "إنستغرام",
              href: "#",
            },
          ],
        },
        {
          title: "قانوني",
          items: [
            {
              label: "سياسة الخصوصية",
              href: "#",
            },
            {
              label: "شروط الاستخدام",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 مطعم قطمه. جميع الحقوق محفوظة."
      bottomRightText="خدمة التوصيل الأسرع في بلبيس"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
