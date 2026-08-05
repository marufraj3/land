// server/index.ts
import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Database from "better-sqlite3";
import multer from "multer";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

// src/data/defaultConfig.ts
var INITIAL_PRODUCT_CONFIG = {
  brandName: "\u09A8\u09C2\u09B0 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u09B9\u09BE\u0989\u09B8 (Noor Fashion)",
  title: "\u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09B6\u09BF\u09AB\u09A8 \u0995\u09BE\u09B0\u099A\u09C1\u09AA\u09BF \u098F\u09AE\u09CD\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF \u09E9-\u09AA\u09BF\u09B8 \u09B8\u09C7\u099F (Royale 3-Piece Collection)",
  tagline: "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u09A6\u09C1\u09AC\u09BE\u0987 \u099A\u09C7\u09B0\u09BF \u09AB\u09CD\u09AF\u09BE\u09AC\u09CD\u09B0\u09BF\u0995 \u0993 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u0995 \u0995\u09BE\u09B0\u099A\u09C1\u09AA\u09BF \u0995\u09BE\u099C | \u09AB\u09CD\u09B0\u09BF \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u0993 \u0995\u09CD\u09AF\u09BE\u09B6 \u0985\u09A8 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF!",
  category: "Three Piece / Premium Party Wear",
  originalPrice: 2500,
  discountPrice: 1290,
  rating: 4.9,
  totalReviewsCount: 482,
  stockCount: 14,
  countdownHours: 3,
  deliveryChargeInside: 0,
  deliveryChargeOutside: 0,
  whatsappNumber: "8801700000000",
  phoneNumber: "01700000000",
  facebookPixelId: "",
  showUrgencyBar: true,
  urgencyBarText: "\u{1F525} \u0986\u099C\u0995\u09C7\u09B0 \u09AC\u09BF\u09B6\u09C7\u09B7 \u0985\u09AB\u09BE\u09B0\u09C7 \u09B8\u09BE\u09B0\u09BE \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C7 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AB\u09CD\u09B0\u09BF! \u0985\u09AB\u09BE\u09B0 \u09B6\u09C7\u09B7 \u09B9\u09A4\u09C7 \u09AC\u09BE\u0995\u09BF: ",
  showLiveSalesPopup: true,
  upsellOffer: {
    enabled: true,
    title: "\u{1F381} \u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u0985\u09AB\u09BE\u09B0: \u09AE\u09CD\u09AF\u09BE\u099A\u09BF\u0982 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0987\u09A8\u09BE\u09B0/\u09B9\u09BF\u099C\u09BE\u09AC \u09B8\u09BE\u09A5\u09C7 \u09A8\u09BF\u09A4\u09C7 \u099A\u09BE\u09A8?",
    description: "\u09E7\u09E6\u09E6% \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09B8\u09C1\u09A4\u09BF \u0987\u09A8\u09BE\u09B0 \u09AC\u09BE \u09B9\u09BF\u099C\u09BE\u09AC (\u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC \u09EA\u09E6%)",
    price: 290,
    originalPrice: 500
  },
  heroImages: [
    {
      id: "img-1",
      url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80",
      caption: "\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09AD\u09BF\u0989 (Front View)",
      type: "front"
    },
    {
      id: "img-2",
      url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80",
      caption: "\u09B8\u09C2\u0995\u09CD\u09B7\u09CD\u09AE \u0995\u09BE\u09B0\u099A\u09C1\u09AA\u09BF \u0993 \u09B8\u09C1\u09A4\u09BE\u09B0 \u0995\u09CD\u09B2\u09CB\u099C-\u0986\u09AA (Fabric Detail)",
      type: "fabric"
    },
    {
      id: "img-3",
      url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80",
      caption: "\u09AE\u09A1\u09C7\u09B2 \u0986\u0989\u099F\u09AB\u09BF\u099F \u09B2\u09C1\u0995 (Model View)",
      type: "model"
    },
    {
      id: "img-4",
      url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80",
      caption: "\u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09A1\u09BF\u099C\u09BE\u0987\u09A8 (Back View)",
      type: "back"
    },
    {
      id: "img-5",
      url: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=80",
      caption: "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0997\u09BF\u09AB\u099F \u09AA\u09CD\u09AF\u09BE\u0995\u09BF\u0982 (Gift Box Packaging)",
      type: "packaging"
    }
  ],
  colors: [
    {
      id: "col-maroon",
      name: "Royal Maroon",
      bnName: "\u09AE\u09C7\u09B0\u09C1\u09A8 \u09B0\u09AF\u09BC\u09BE\u09B2",
      hex: "#70151f",
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80",
      inStock: true
    },
    {
      id: "col-green",
      name: "Emerald Green",
      bnName: "\u098F\u09AE\u09BE\u09B0\u09C7\u09B2\u09CD\u09A1 \u0997\u09CD\u09B0\u09C0\u09A8",
      hex: "#0d5c3a",
      imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80",
      inStock: true
    },
    {
      id: "col-blue",
      name: "Navy Blue",
      bnName: "\u09B0\u09AF\u09BC\u09BE\u09B2 \u09A8\u09C7\u09AD\u09BF \u09AC\u09CD\u09B2\u09C1",
      hex: "#11224d",
      imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80",
      inStock: true
    },
    {
      id: "col-rosegold",
      name: "Rose Gold",
      bnName: "\u09B0\u09CB\u099C \u0997\u09CB\u09B2\u09CD\u09A1 \u099A\u09C7\u09B0\u09BF",
      hex: "#b76e79",
      imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
      inStock: true
    }
  ],
  sizes: [
    { id: "sz-m", name: "M", chest: '38"', length: '44"', sleeve: '20"', fit: "Comfort Fit", inStock: true },
    { id: "sz-l", name: "L", chest: '40"', length: '46"', sleeve: '21"', fit: "Comfort Fit", inStock: true },
    { id: "sz-xl", name: "XL", chest: '42"', length: '48"', sleeve: '22"', fit: "Comfort Fit", inStock: true },
    { id: "sz-xxl", name: "XXL", chest: '44"', length: '50"', sleeve: '22.5"', fit: "Comfort Fit", inStock: true }
  ],
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  videoPoster: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80",
  trustBadges: [
    { title: "\u0995\u09CD\u09AF\u09BE\u09B6 \u0985\u09A8 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF", subtitle: "\u09AA\u09A3\u09CD\u09AF \u09B9\u09BE\u09A4\u09C7 \u09AA\u09C7\u09DF\u09C7 \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u0995\u09B0\u09C1\u09A8", icon: "Banknote" },
    { title: "\u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u099A\u09C7\u0995\u09A1", subtitle: "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982", icon: "ShieldCheck" },
    { title: "\u09B8\u09B9\u099C \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8", subtitle: "\u09AA\u099B\u09A8\u09CD\u09A6 \u09A8\u09BE \u09B9\u09B2\u09C7 \u09E9 \u09A6\u09BF\u09A8\u09C7 \u0987\u099C\u09BF \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8", icon: "RotateCcw" },
    { title: "\u09A6\u09CD\u09B0\u09C1\u09A4 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF", subtitle: "\u09B8\u09BE\u09B0\u09BE \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C7 \u09E8-\u09E9 \u09A6\u09BF\u09A8\u09C7 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF", icon: "Truck" }
  ],
  whyBuyFeatures: [
    {
      icon: "Award",
      title: "\u098F\u0995\u09CD\u09B8\u09AA\u09CB\u09B0\u09CD\u099F \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u099A\u09C7\u09B0\u09BF \u09AB\u09CD\u09AF\u09BE\u09AC\u09CD\u09B0\u09BF\u0995",
      description: "\u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B8\u09AB\u099F, \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0993 \u099F\u09C7\u0995\u09B8\u0987 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09A6\u09C1\u09AC\u09BE\u0987 \u099A\u09C7\u09B0\u09BF \u09B8\u09BF\u09B2\u09CD\u0995/\u09B6\u09BF\u09AB\u09A8 \u0995\u09BE\u09AA\u09DC\u09C7 \u09A4\u09C8\u09B0\u09BF\u0964"
    },
    {
      icon: "Sparkles",
      title: "\u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09AE\u09C7\u09A1 \u0995\u09BE\u09B0\u099A\u09C1\u09AA\u09BF \u0993 \u098F\u09AE\u09CD\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF",
      description: "\u0985\u09AD\u09BF\u099C\u09CD\u099E \u0995\u09BE\u09B0\u09BF\u0997\u09B0 \u09A6\u09CD\u09AC\u09BE\u09B0\u09BE \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09B8\u09C1\u09A4\u09BE, \u099C\u09B0\u09BF \u0993 \u0995\u09BE\u099A\u09C7\u09B0 \u09AA\u09C1\u0981\u09A4\u09BF\u09B0 \u09A8\u09BE\u09A8\u09CD\u09A6\u09A8\u09BF\u0995 \u0995\u09BE\u099C\u0964"
    },
    {
      icon: "HeartHandshake",
      title: "\u09E7\u09E6\u09E6% \u09B0\u0999 \u0993 \u09B8\u09C1\u09A4\u09BE\u09B0 \u0997\u09CD\u09AF\u09BE\u09B0\u09BE\u09A8\u09CD\u099F\u09BF",
      description: "\u09A7\u09CB\u09DF\u09BE\u09B0 \u09AA\u09B0\u09C7\u0993 \u09B8\u09C1\u09A4\u09BE \u0986\u09B2\u0997\u09BE \u09B9\u09AC\u09C7 \u09A8\u09BE \u098F\u09AC\u0982 \u09B0\u0999\u09C7\u09B0 \u0995\u09CB\u09A8\u09CB \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8 \u0986\u09B8\u09AC\u09C7 \u09A8\u09BE\u0964"
    },
    {
      icon: "Crown",
      title: "\u0986\u09AD\u09BF\u099C\u09BE\u09A4\u09CD\u09AF\u09AA\u09C2\u09B0\u09CD\u09A3 \u0987\u0989\u09A8\u09BF\u0995 \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09A1\u09BF\u099C\u09BE\u0987\u09A8",
      description: "\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AA\u09BE\u09B0\u09CD\u099F\u09BF, \u0997\u09BE\u09DF\u09C7 \u09B9\u09B2\u09C1\u09A6 \u09AC\u09BE \u0989\u09CE\u09B8\u09AC\u09C7\u09B0 \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7 \u0985\u09A8\u09A8\u09CD\u09AF \u0986\u09AD\u09BF\u099C\u09BE\u09A4\u09CD\u09AF \u09AB\u09C1\u099F\u09BF\u09DF\u09C7 \u09A4\u09C1\u09B2\u09AC\u09C7\u0964"
    },
    {
      icon: "Clock",
      title: "\u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09C0 \u0993 \u09B8\u09B9\u099C\u09C7 \u09A7\u09CB\u09DF\u09BE\u09AF\u09CB\u0997\u09CD\u09AF",
      description: "\u09AC\u09BE\u09B0\u09AC\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7 \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09B6\u09BE\u0987\u09A8 \u09A8\u09B7\u09CD\u099F \u09B9\u09DF \u09A8\u09BE\u0964 \u09A1\u09CD\u09B0\u09BE\u0987 \u0995\u09CD\u09B2\u09BF\u09A8 \u09AC\u09BE \u099C\u09C7\u09A8\u09CD\u099F\u09BE\u09B2 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u0993\u09DF\u09BE\u09B6\u09AF\u09CB\u0997\u09CD\u09AF\u0964"
    },
    {
      icon: "Smile",
      title: "\u09E7\u09E6\u09E6% \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0987\u09A8\u09BE\u09B0 \u09B2\u09BE\u0987\u09A8\u09BF\u0982",
      description: "\u09AD\u09C7\u09A4\u09B0\u09C7 \u09A6\u09C7\u09DF\u09BE \u09B9\u09DF\u09C7\u099B\u09C7 \u09B8\u09AB\u099F \u09B8\u09C1\u09A4\u09BF \u0987\u09A8\u09BE\u09B0, \u09AF\u09BE \u0997\u09B0\u09AE\u09C7\u0993 \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09B0\u09BE\u09AE \u09A6\u09C7\u09DF\u0964"
    }
  ],
  specialOffers: [
    {
      id: "offer-1",
      title: "\u09E7 \u099F\u09BF \u09A1\u09CD\u09B0\u09C7\u09B8 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C",
      subtitle: "\u09E7 \u09AA\u09BF\u09B8 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09E9-\u09AA\u09BF\u09B8 \u09B8\u09C7\u099F",
      quantity: 1,
      price: 1290,
      originalPrice: 2500,
      savingsText: "\u09AC\u09BE\u099C\u09C7\u099F \u09B8\u09BE\u09B6\u09CD\u09B0\u09DF\u09C0 \u09A1\u09BF\u09B2 (Save \u09F31210)"
    },
    {
      id: "offer-2",
      title: "\u09E8 \u099F\u09BF \u09A1\u09CD\u09B0\u09C7\u09B8 \u09A7\u09BE\u09AE\u09BE\u0995\u09BE \u0985\u09AB\u09BE\u09B0! (\u09B8\u09C7\u09B0\u09BE \u09AE\u09C2\u09B2\u09CD\u09AF)",
      subtitle: "\u09E8 \u09AA\u09BF\u09B8 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09E9-\u09AA\u09BF\u09B8 \u09B8\u09C7\u099F (\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09E8 \u0995\u09BE\u09B2\u09BE\u09B0)",
      quantity: 2,
      price: 2390,
      originalPrice: 5e3,
      isPopular: true,
      savingsText: "\u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u09F3\u09E7\u09EF\u09E6 \u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC! + \u09AB\u09CD\u09B0\u09BF \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF"
    }
  ],
  faqs: [
    {
      id: "faq-1",
      question: "\u09AA\u09A3\u09CD\u09AF \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997 \u0986\u099B\u09C7 \u0995\u09BF?",
      answer: '\u09B9\u09CD\u09AF\u09BE\u0981, \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09AC \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7 \u09B8\u09BE\u09B0\u09BE \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C7 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 "\u0995\u09CD\u09AF\u09BE\u09B6 \u0985\u09A8 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF" (Cash on Delivery) \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09B0\u09DF\u09C7\u099B\u09C7\u0964 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AE\u09CD\u09AF\u09BE\u09A8\u09C7\u09B0 \u09B8\u09BE\u09AE\u09A8\u09C7 \u0995\u09BE\u09AA\u09DC \u09A6\u09C7\u0996\u09C7 \u099A\u09C7\u0995 \u0995\u09B0\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09AA\u09BE\u09B0\u09AC\u09C7\u09A8\u0964'
    },
    {
      id: "faq-2",
      question: "\u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AA\u09C7\u09A4\u09C7 \u0995\u09A4\u09A6\u09BF\u09A8 \u09B8\u09AE\u09DF \u09B2\u09BE\u0997\u09AC\u09C7?",
      answer: "\u09A2\u09BE\u0995\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09E8\u09EA-\u09EA\u09EE \u0998\u09A3\u09CD\u099F\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u09AC\u0982 \u09A2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09E8-\u09E9 \u0995\u09BE\u09B0\u09CD\u09AF\u09A6\u09BF\u09AC\u09B8\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AA\u09CC\u0981\u099B\u09C7 \u09A6\u09C7\u0993\u09DF\u09BE \u09B9\u09DF\u0964"
    },
    {
      id: "faq-3",
      question: "\u09AA\u09A3\u09CD\u09AF \u09AA\u099B\u09A8\u09CD\u09A6 \u09A8\u09BE \u09B9\u09B2\u09C7 \u09AC\u09BE \u09B8\u09BE\u0987\u099C\u09C7 \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u09B9\u09B2\u09C7 \u0995\u09B0\u09A3\u09C0\u09AF\u09BC \u0995\u09BF?",
      answer: "\u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF\u09B0 \u09B8\u09AE\u09DF \u0995\u09CB\u09A8\u09CB \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u09AE\u09A8\u09C7 \u09B9\u09B2\u09C7 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AE\u09CD\u09AF\u09BE\u09A8 \u09A5\u09BE\u0995\u09BE \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09DF \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u0995\u09B2 \u09A6\u09BF\u09A8\u0964 \u0986\u09AE\u09B0\u09BE \u09B8\u09BE\u09A5\u09C7 \u09B8\u09BE\u09A5\u09C7\u0987 \u09B8\u09BE\u0987\u099C \u098F\u0995\u09CD\u09B8\u099A\u09C7\u099E\u09CD\u099C \u09AC\u09BE \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09AA\u09CD\u09B0\u09B8\u09C7\u09B8 \u0995\u09B0\u09C7 \u09A6\u09BF\u09AC\u09CB\u0964"
    },
    {
      id: "faq-4",
      question: "\u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09B0\u0999 \u09AC\u09BE \u09B8\u09C1\u09A4\u09BE\u09B0 \u0997\u09CD\u09AF\u09BE\u09B0\u09BE\u09A8\u09CD\u099F\u09BF \u0986\u099B\u09C7 \u0995\u09BF?",
      answer: "\u099C\u09C0, \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09A1\u09CD\u09B0\u09C7\u09B8\u09C7 \u09E7\u09E6\u09E6% \u09B8\u09C1\u09A4\u09BE \u0993 \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09B0\u0999\u09C7\u09B0 \u09A8\u09BF\u09B6\u09CD\u099A\u09DF\u09A4\u09BE \u09A6\u09C7\u0993\u09DF\u09BE \u09B9\u09DF\u0964 \u09B0\u0999 \u0989\u09A0\u09B2\u09C7 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u099F\u09BE\u0995\u09BE \u09AB\u09C7\u09B0\u09A4 \u09A6\u09C7\u09DF\u09BE \u09B9\u09AC\u09C7\u0964"
    },
    {
      id: "faq-5",
      question: "\u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u099A\u09BE\u09B0\u09CD\u099C \u0995\u09A4 \u09A6\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7?",
      answer: "\u0986\u099C\u0995\u09C7\u09B0 \u09AC\u09BF\u09B6\u09C7\u09B7 \u0985\u09AB\u09BE\u09B0\u09C7 \u09B8\u09BE\u09B0\u09BE \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C7 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AB\u09CD\u09B0\u09BF! \u0995\u09CB\u09A8\u09CB \u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u099F\u09BE\u0995\u09BE \u09A6\u09C7\u09DF\u09BE \u09B2\u09BE\u0997\u09AC\u09C7 \u09A8\u09BE\u0964"
    }
  ],
  reviews: [
    {
      id: "rev-1",
      customerName: "\u09B8\u09BE\u09A8\u099C\u09BF\u09A6\u09BE \u0987\u09B8\u09B2\u09BE\u09AE",
      city: "\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0, \u09A2\u09BE\u0995\u09BE",
      rating: 5,
      date: "\u0986\u099C\u0995\u09C7",
      comment: "\u0986\u09B2\u09B9\u09BE\u09AE\u09A6\u09C1\u09B2\u09BF\u09B2\u09CD\u09B2\u09BE\u09B9 \u09A1\u09CD\u09B0\u09C7\u09B8\u099F\u09BF \u09B9\u09BE\u09A4\u09C7 \u09AA\u09C7\u09DF\u09C7 \u0985\u09A8\u09C7\u0995 \u0996\u09C1\u09B6\u09BF \u09B9\u09DF\u09C7\u099B\u09BF! \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u0985\u09A8\u09C7\u0995 \u09B8\u09AB\u099F \u098F\u09AC\u0982 \u098F\u09AE\u09CD\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF \u0995\u09BE\u099C\u099F\u09BE \u098F\u0995\u09A6\u09AE \u099B\u09AC\u09BF\u09B0 \u09AE\u09A4\u09CB\u0987 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u0964 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982 \u0993 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF\u0993 \u0996\u09C1\u09AC \u09AB\u09BE\u09B8\u09CD\u099F \u099B\u09BF\u09B2\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      colorPurchased: "\u09AE\u09C7\u09B0\u09C1\u09A8 \u09B0\u09AF\u09BC\u09BE\u09B2"
    },
    {
      id: "rev-2",
      customerName: "\u09A8\u09C1\u09B8\u09B0\u09BE\u09A4 \u099C\u09BE\u09B9\u09BE\u09A8 \u09A4\u09BE\u09A8\u09BF\u09DF\u09BE",
      city: "\u099A\u099F\u09CD\u099F\u0997\u09CD\u09B0\u09BE\u09AE",
      rating: 5,
      date: "\u0997\u09A4\u0995\u09BE\u09B2",
      comment: "\u0985\u09A8\u09B2\u09BE\u0987\u09A8\u09C7 \u0995\u09BE\u09AA\u09DC \u0995\u09BF\u09A8\u09C7 \u098F\u09A4\u09A6\u09BF\u09A8 \u0985\u09A8\u09C7\u0995 \u09AD\u09DF \u09AA\u09C7\u09A4\u09BE\u09AE, \u0995\u09BF\u09A8\u09CD\u09A4\u09C1 \u0986\u09AA\u09A8\u09BE\u09A6\u09C7\u09B0 \u09A1\u09CD\u09B0\u09C7\u09B8\u099F\u09BE \u09A6\u09C7\u0996\u09C7 \u09AE\u09A8 \u09AD\u09B0\u09C7 \u0997\u09C7\u099B\u09C7! \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09B6\u09BE\u0987\u09A8 \u0986\u09B0 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982 \u09AE\u09BE\u09B6\u09BE\u09B2\u09CD\u09B2\u09BE\u09B9 \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC\u0964 \u0986\u09AC\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09AC\u09CB \u0987\u09A8\u09B6\u09BE\u0986\u09B2\u09CD\u09B2\u09BE\u09B9\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      colorPurchased: "\u098F\u09AE\u09BE\u09B0\u09C7\u09B2\u09CD\u09A1 \u0997\u09CD\u09B0\u09C0\u09A8"
    },
    {
      id: "rev-3",
      customerName: "\u09AB\u09BE\u09B0\u099C\u09BE\u09A8\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0 \u09B0\u09C1\u09AE\u09BF",
      city: "\u09B8\u09BF\u09B2\u09C7\u099F",
      rating: 5,
      date: "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
      comment: "\u09E8\u099F\u09BF \u09A1\u09CD\u09B0\u09C7\u09B8\u09C7\u09B0 \u09A7\u09BE\u09AE\u09BE\u0995\u09BE \u0985\u09AB\u09BE\u09B0\u099F\u09BE \u09A8\u09BF\u09DF\u09C7\u099B\u09BF\u09B2\u09BE\u09AE\u0964 \u09A6\u09C1\u0987\u099F\u09BE \u0995\u09BE\u09B2\u09BE\u09B0\u0987 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u098F\u09B8\u09C7\u099B\u09C7\u0964 \u09B8\u09C7\u09B2\u09BE\u0987 \u098F\u0995\u09A6\u09AE \u09A8\u09BF\u0996\u09C1\u0981\u09A4\u0964 \u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6 \u09A8\u09C2\u09B0 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u09B9\u09BE\u0989\u09B8\u0995\u09C7 \u098F\u09A4 \u0995\u09AE \u09A6\u09BE\u09AE\u09C7 \u098F\u09A4 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09A1\u09CD\u09B0\u09C7\u09B8 \u09A6\u09C7\u09AF\u09BC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
      colorPurchased: "\u09B0\u09AF\u09BC\u09BE\u09B2 \u09A8\u09C7\u09AD\u09BF \u09AC\u09CD\u09B2\u09C1",
      isFacebookScreenshot: true
    },
    {
      id: "rev-4",
      customerName: "\u09AE\u09C7\u09B9\u099C\u09BE\u09AC\u09BF\u09A8 \u09AE\u09C7\u09B9\u09C1",
      city: "\u0989\u09A4\u09CD\u09A4\u09B0\u09BE, \u09A2\u09BE\u0995\u09BE",
      rating: 5,
      date: "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
      comment: "\u099B\u09AC\u09BF\u09A4\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09A6\u09C7\u0996\u09C7\u099B\u09BF \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7 \u0986\u09B0\u09CB \u09AC\u09C7\u09B6\u09BF \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0! \u0995\u09BE\u09B0\u099A\u09C1\u09AA\u09BF \u0995\u09BE\u099C\u0997\u09C1\u09B2\u09CB \u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u0986\u09B2\u09CB \u099B\u09DC\u09BE\u09DF\u0964 \u0993\u09DC\u09A8\u09BE\u09B0 \u0995\u09BE\u099C\u099F\u09BE\u0993 \u0985\u09A8\u09C7\u0995 \u09AC\u09DC \u0993 \u09AD\u09BE\u09B0\u09C0\u0964 \u09EB \u09B8\u09CD\u099F\u09BE\u09B0 \u09A8\u09BE \u09A6\u09BF\u09DF\u09C7 \u09AA\u09BE\u09B0\u09B2\u09BE\u09AE \u09A8\u09BE\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      colorPurchased: "\u09B0\u09CB\u099C \u0997\u09CB\u09B2\u09CD\u09A1 \u099A\u09C7\u09B0\u09BF"
    },
    {
      id: "rev-5",
      customerName: "\u09B8\u09BE\u09AC\u09B0\u09BF\u09A8\u09BE \u09B8\u09C1\u09B2\u09A4\u09BE\u09A8\u09BE",
      city: "\u09B0\u09BE\u099C\u09B6\u09BE\u09B9\u09C0",
      rating: 5,
      date: "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
      comment: "\u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AE\u09CD\u09AF\u09BE\u09A8 \u098F\u09B8\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u099A\u09C7\u0995 \u0995\u09B0\u09A4\u09C7 \u09A6\u09BF\u09B2\u09CB, \u098F\u099F\u09BE \u0996\u09C1\u09AC \u09AD\u09BE\u09B2\u09CB \u09B2\u09C7\u0997\u09C7\u099B\u09C7\u0964 \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982 \u09E7\u09E6\u09E6/\u09E7\u09E6\u09E6\u0964",
      verified: true
    },
    {
      id: "rev-6",
      customerName: "\u09A4\u09BE\u09A8\u099C\u09BF\u09A8\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
      city: "\u0995\u09C1\u09AE\u09BF\u09B2\u09CD\u09B2\u09BE",
      rating: 5,
      date: "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
      comment: "\u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u09A5\u09CD\u09B0\u09BF-\u09AA\u09BF\u09B8! \u09AA\u09BE\u09B0\u09CD\u099F\u09BF\u09A4\u09C7 \u09AA\u09B0\u09C7 \u0997\u09BF\u09DF\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u09B8\u09AC\u09BE\u0987 \u0985\u09A8\u09C7\u0995 \u09AA\u09CD\u09B0\u09B6\u0982\u09B8\u09BE \u0995\u09B0\u09C7\u099B\u09C7\u0964 \u0995\u09BE\u09AA\u09DC\u09C7 \u0995\u09CB\u09A8\u09CB \u09AD\u09BE\u0981\u099C \u09AA\u09DC\u09C7 \u09A8\u09BE \u09B8\u09B9\u099C\u09C7\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "rev-7",
      customerName: "\u09AB\u09BE\u09A4\u09C7\u09AE\u09BE \u09AC\u09C7\u0997\u09AE",
      city: "\u0997\u09BE\u099C\u09C0\u09AA\u09C1\u09B0",
      rating: 5,
      date: "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
      comment: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09A6\u09BF\u09A8\u0987 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AA\u09C7\u09DF\u09C7\u099B\u09BF! \u09B8\u09A4\u09CD\u09AF\u09BF \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8\u0964 \u09A1\u09CD\u09B0\u09C7\u09B8\u09C7\u09B0 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995 \u0996\u09C1\u09AC\u0987 \u09B8\u09AB\u099F \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995\u0964",
      verified: true,
      isFacebookScreenshot: true
    },
    {
      id: "rev-8",
      customerName: "\u09A8\u09BE\u09B8\u09B0\u09BF\u09A8 \u09AA\u09BE\u09B0\u09AD\u09C0\u09A8",
      city: "\u09AC\u0997\u09C1\u09DC\u09BE",
      rating: 5,
      date: "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
      comment: "\u0986\u09AE\u09BE\u09B0 \u09AC\u09CB\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AE\u09A6\u09BF\u09A8\u09C7\u09B0 \u0997\u09BF\u09AB\u099F \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u09A8\u09BF\u09DF\u09C7\u099B\u09BF\u09B2\u09BE\u09AE\u0964 \u0993 \u0985\u09A8\u09C7\u0995 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u099B\u09C7! \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09AE\u09BE\u09A8 \u098F\u0995\u09A6\u09AE \u098F\u0995\u09CD\u09B8\u09AA\u09CB\u09B0\u09CD\u099F \u0995\u09CB\u09AF\u09BC\u09BE\u09B2\u09BF\u099F\u09BF\u0964",
      verified: true
    },
    {
      id: "rev-9",
      customerName: "\u09B0\u09BE\u09AC\u09C7\u09DF\u09BE \u09AC\u09B8\u09B0\u09BF",
      city: "\u0996\u09C1\u09B2\u09A8\u09BE",
      rating: 5,
      date: "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u0985\u09A8\u09B2\u09BE\u0987\u09A8\u09C7 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09DF \u098F\u099F\u09BE \u0986\u09AE\u09BE\u09B0 \u09B8\u09C7\u09B0\u09BE \u0985\u09AD\u09BF\u099C\u09CD\u099E\u09A4\u09BE! \u09AF\u09C7\u09AE\u09A8 \u0995\u09BE\u09B2\u09BE\u09B0 \u099A\u09C7\u09DF\u09C7\u099B\u09BF \u09A0\u09BF\u0995 \u09B8\u09C7\u099F\u09BE\u0987 \u09AA\u09C7\u09DF\u09C7\u099B\u09BF\u0964 \u09B8\u09BE\u0987\u099C \u0997\u09BE\u0987\u09A1 \u09A6\u09C7\u0996\u09C7 M \u09B8\u09BE\u0987\u099C \u09A8\u09BF\u09DF\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u09AA\u09BE\u09B0\u09AB\u09C7\u0995\u09CD\u099F \u09AB\u09BF\u099F \u09B9\u09DF\u09C7\u099B\u09C7\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "rev-10",
      customerName: "\u09B8\u09C1\u09AE\u09BE\u0987\u09AF\u09BC\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
      city: "\u09A7\u09BE\u09A8\u09AE\u09A8\u09CD\u09A1\u09BF, \u09A2\u09BE\u0995\u09BE",
      rating: 5,
      date: "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u09AE\u09C7\u09B0\u09C1\u09A8 \u0995\u09BE\u09B2\u09BE\u09B0\u099F\u09BE \u098F\u0995\u09A6\u09AE \u0997\u09B0\u09CD\u099C\u09BF\u09AF\u09BC\u09BE\u09B8! \u0997\u09B2\u09BE\u09B0 \u0995\u09BE\u099C\u099F\u09BE \u0985\u09A8\u09C7\u0995 \u09B9\u09BE\u0987\u09B2\u09BE\u0987\u099F\u09C7\u09A1 \u09A6\u09C7\u0996\u09BE\u09DF\u0964 \u09A5\u09CD\u09AF\u09BE\u0982\u0995 \u0987\u0989!",
      verified: true
    },
    {
      id: "rev-11",
      customerName: "\u09B6\u09BE\u09B0\u09AE\u09BF\u09A8 \u09B0\u09B9\u09AE\u09BE\u09A8",
      city: "\u09A8\u09BE\u09B0\u09BE\u09DF\u09A3\u0997\u099E\u09CD\u099C",
      rating: 5,
      date: "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u09B0\u09C7\u099F\u09BF\u0982 \u09A6\u09C7\u0996\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u09B9\u09A4\u09BE\u09B6 \u09B9\u09A4\u09C7 \u09B9\u09DF\u09A8\u09BF\u0964 \u09AB\u09CD\u09B0\u09BF \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09AA\u09C7\u09DF \u09B2\u09BE\u09AD\u099C\u09A8\u0995 \u09AE\u09A8\u09C7 \u09B9\u09B2\u09CB\u0964",
      verified: true
    },
    {
      id: "rev-12",
      customerName: "\u0986\u09AB\u09B8\u09BE\u09A8\u09BE \u09AA\u09BE\u09B0\u09AD\u09C0\u09A8",
      city: "\u09AC\u09B0\u09BF\u09B6\u09BE\u09B2",
      rating: 5,
      date: "\u09E8 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u09A6\u09C1\u09B0\u09CD\u09A6\u09BE\u09A8\u09CD\u09A4 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF! \u09B0\u0999 \u09AC\u09BE \u0995\u09BE\u099C\u09C7\u09B0 \u0995\u09CB\u09A8\u09CB \u0996\u09C1\u0981\u09A4 \u09AA\u09BE\u0987\u09A8\u09BF\u0964 \u09B8\u09C7\u09B2\u09BE\u0987 \u0985\u09A8\u09C7\u0995 \u09AE\u099C\u09AC\u09C1\u09A4\u0964",
      verified: true,
      photoUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "rev-13",
      customerName: "\u09AE\u09A8\u09BF\u09B0\u09BE \u09B8\u09C1\u09B2\u09A4\u09BE\u09A8\u09BE",
      city: "\u09AE\u09DF\u09AE\u09A8\u09B8\u09BF\u0982\u09B9",
      rating: 5,
      date: "\u09E8 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u09A2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09E9 \u09A6\u09BF\u09A8\u09C7 \u09AA\u09C7\u09DF\u09C7 \u0997\u09C7\u099B\u09BF\u0964 \u09AA\u09CD\u09AF\u09BE\u0995\u09BF\u0982\u0993 \u0996\u09C1\u09AC \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u099B\u09BF\u09B2\u0964",
      verified: true
    },
    {
      id: "rev-14",
      customerName: "\u09B0\u09C7\u09B9\u09BE\u09A8\u09BE \u0996\u09BE\u09A4\u09C1\u09A8",
      city: "\u09B0\u0982\u09AA\u09C1\u09B0",
      rating: 5,
      date: "\u09E8 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u098F\u09AE\u09BE\u09B0\u09C7\u09B2\u09CD\u09A1 \u0997\u09CD\u09B0\u09BF\u09A8 \u0995\u09BE\u09B2\u09BE\u09B0 \u09A1\u09CD\u09B0\u09C7\u09B8\u099F\u09BE \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09A6\u09C7\u0996\u09BE\u09AF\u09BC\u0964 \u0993\u09DC\u09A8\u09BE\u09B0 \u09AC\u09B9\u09B0\u0993 \u0985\u09A8\u09C7\u0995 \u09AC\u09DC\u0964",
      verified: true
    },
    {
      id: "rev-15",
      customerName: "\u09A4\u09BE\u09A8\u09BF\u09DF\u09BE \u09B0\u09B9\u09AE\u09BE\u09A8",
      city: "\u09AF\u09B6\u09CB\u09B0",
      rating: 5,
      date: "\u09E9 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
      comment: "\u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995, \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0987\u09A8\u09BE\u09B0 \u09A6\u09C7\u09DF\u09BE \u0986\u099B\u09C7 \u09AD\u09C7\u09A4\u09B0\u09C7\u0964 \u09AA\u09CD\u09B0\u09BE\u0987\u09B8 \u0985\u09A8\u09C1\u09AF\u09BE\u09DF\u09C0 \u09AC\u09C7\u09B8\u09CD\u099F \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09A1\u09CD\u09B0\u09C7\u09B8\u0964",
      verified: true
    }
  ]
};

// server/index.ts
var root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
if (process.env.NODE_ENV === "production" && (!process.env.JWT_SECRET || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD)) {
  throw new Error("Production requires JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD in .env");
}
var dataDir = path.resolve(root, process.env.DATA_DIR || "data");
var uploadDir = path.join(dataDir, "uploads");
fs.mkdirSync(uploadDir, { recursive: true });
var db = new Database(path.join(dataDir, "landing-pages.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  config_json TEXT NOT NULL,
  sections_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  page_id TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  address TEXT NOT NULL,
  city_area TEXT NOT NULL,
  selected_color TEXT NOT NULL,
  selected_size TEXT NOT NULL,
  selected_offer_id TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  product_price REAL NOT NULL,
  delivery_fee REAL NOT NULL,
  total_amount REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(page_id) REFERENCES pages(id)
);
CREATE INDEX IF NOT EXISTS idx_orders_page ON orders(page_id);
CREATE INDEX IF NOT EXISTS idx_orders_mobile ON orders(mobile_number);
`);
try {
  db.exec(`ALTER TABLE orders ADD COLUMN upsell_added INTEGER DEFAULT 0`);
} catch {
}
try {
  db.exec(`ALTER TABLE orders ADD COLUMN upsell_price REAL DEFAULT 0`);
} catch {
}
var defaultSections = [
  "hero",
  "trust",
  "gallery",
  "video",
  "features",
  "colors",
  "sizes",
  "reviews",
  "offers",
  "faq",
  "order",
  "finalCta"
].map((type, order) => ({ id: `${type}-default`, type, enabled: true, order }));
if (!db.prepare("SELECT id FROM users LIMIT 1").get()) {
  const email = process.env.ADMIN_EMAIL || "admin@example.com";
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  db.prepare("INSERT INTO users(email,password_hash,name) VALUES(?,?,?)").run(email, bcrypt.hashSync(password, 12), "Administrator");
}
if (!db.prepare("SELECT id FROM pages LIMIT 1").get()) {
  db.prepare("INSERT INTO pages(id,name,slug,status,config_json,sections_json) VALUES(?,?,?,?,?,?)").run(crypto.randomUUID(), "Main Landing Page", "home", "published", JSON.stringify(INITIAL_PRODUCT_CONFIG), JSON.stringify(defaultSections));
}
var app = express();
app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(uploadDir, { maxAge: "7d" }));
var secret = process.env.JWT_SECRET || "development-only-change-this-secret";
var sign = (user) => jwt.sign({ sub: user.id, email: user.email, name: user.name }, secret, { expiresIn: "12h" });
var auth = (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  try {
    req.user = jwt.verify(token || "", secret);
    next();
  } catch {
    res.status(401).json({ message: "Unauthorized" });
  }
};
var loginLimiter = rateLimit({ windowMs: 15 * 6e4, limit: 10, standardHeaders: true, legacyHeaders: false });
var orderLimiter = rateLimit({ windowMs: 10 * 6e4, limit: 20, standardHeaders: true, legacyHeaders: false });
function serializePage(row) {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    status: row.status,
    config: JSON.parse(row.config_json),
    sections: JSON.parse(row.sections_json),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
var cleanSlug = (value) => String(value || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
app.post("/api/auth/login", loginLimiter, (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE email=?").get(String(req.body?.email || "").toLowerCase());
  if (!user || !bcrypt.compareSync(String(req.body?.password || ""), user.password_hash)) return res.status(401).json({ message: "\u0987\u09AE\u09C7\u0987\u09B2 \u09AC\u09BE \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09B8\u09A0\u09BF\u0995 \u09A8\u09DF" });
  res.json({ token: sign(user), user: { id: user.id, email: user.email, name: user.name } });
});
app.get("/api/auth/me", auth, (req, res) => res.json({ user: req.user }));
app.get("/api/public/pages/:slug", (req, res) => {
  const row = db.prepare("SELECT * FROM pages WHERE slug=? AND status='published'").get(req.params.slug);
  if (!row) return res.status(404).json({ message: "Landing page \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF" });
  res.json({ page: serializePage(row) });
});
app.get("/api/admin/pages", auth, (_req, res) => {
  const rows = db.prepare("SELECT * FROM pages ORDER BY updated_at DESC").all();
  res.json({ pages: rows.map(serializePage) });
});
app.post("/api/admin/pages", auth, (req, res) => {
  const source = req.body?.duplicateFrom ? db.prepare("SELECT * FROM pages WHERE id=?").get(req.body.duplicateFrom) : null;
  const slug = cleanSlug(req.body?.slug);
  if (!slug) return res.status(400).json({ message: "Valid slug \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8" });
  const page = {
    id: crypto.randomUUID(),
    name: String(req.body?.name || "New Landing Page").slice(0, 120),
    slug,
    status: "draft",
    config: source ? JSON.parse(source.config_json) : INITIAL_PRODUCT_CONFIG,
    sections: source ? JSON.parse(source.sections_json) : defaultSections
  };
  try {
    db.prepare("INSERT INTO pages(id,name,slug,status,config_json,sections_json) VALUES(?,?,?,?,?,?)").run(page.id, page.name, page.slug, page.status, JSON.stringify(page.config), JSON.stringify(page.sections));
    res.status(201).json({ page });
  } catch {
    res.status(409).json({ message: "\u098F\u0987 slug \u0986\u0997\u09C7 \u09A5\u09C7\u0995\u09C7\u0987 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u09B9\u09DF\u09C7\u099B\u09C7" });
  }
});
app.put("/api/admin/pages/:id", auth, (req, res) => {
  const current = db.prepare("SELECT * FROM pages WHERE id=?").get(req.params.id);
  if (!current) return res.status(404).json({ message: "Page not found" });
  const slug = cleanSlug(req.body?.slug ?? current.slug);
  const status = req.body?.status === "published" ? "published" : "draft";
  try {
    db.prepare(`UPDATE pages SET name=?,slug=?,status=?,config_json=?,sections_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(
      String(req.body?.name || current.name).slice(0, 120),
      slug,
      status,
      JSON.stringify(req.body?.config || JSON.parse(current.config_json)),
      JSON.stringify(Array.isArray(req.body?.sections) ? req.body.sections : JSON.parse(current.sections_json)),
      req.params.id
    );
    res.json({ page: serializePage(db.prepare("SELECT * FROM pages WHERE id=?").get(req.params.id)) });
  } catch {
    res.status(409).json({ message: "Slug duplicate \u09AC\u09BE data invalid" });
  }
});
app.delete("/api/admin/pages/:id", auth, (req, res) => {
  const count = db.prepare("SELECT COUNT(*) count FROM pages").get();
  if (count.count <= 1) return res.status(400).json({ message: "\u09B6\u09C7\u09B7 landing page delete \u0995\u09B0\u09BE \u09AF\u09BE\u09AC\u09C7 \u09A8\u09BE" });
  db.transaction(() => {
    db.prepare("DELETE FROM orders WHERE page_id=?").run(req.params.id);
    db.prepare("DELETE FROM pages WHERE id=?").run(req.params.id);
  })();
  res.status(204).end();
});
app.post("/api/public/pages/:slug/orders", orderLimiter, (req, res) => {
  const pageRow = db.prepare("SELECT * FROM pages WHERE slug=? AND status='published'").get(req.params.slug);
  if (!pageRow) return res.status(404).json({ message: "Page not found" });
  const config = JSON.parse(pageRow.config_json);
  const body = req.body || {};
  const color = config.colors?.find((x) => x.id === body.colorId && x.inStock);
  const size = config.sizes?.find((x) => x.id === body.sizeId && x.inStock);
  const offer = config.specialOffers?.find((x) => x.id === body.offerId);
  if (!color || !size || !offer) return res.status(400).json({ message: "\u09B8\u09A0\u09BF\u0995 color, size \u0993 offer \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8 \u0995\u09B0\u09C1\u09A8" });
  const fullName = String(body.fullName || "").trim(), mobile = String(body.mobileNumber || "").replace(/\D/g, ""), address = String(body.address || "").trim();
  if (fullName.length < 2 || !/^01\d{9}$/.test(mobile) || address.length < 8) return res.status(400).json({ message: "\u09A8\u09BE\u09AE, \u09E7\u09E7 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u0993 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE \u09A6\u09BF\u09A8" });
  const delivery = body.cityArea === "inside_dhaka" ? Number(config.deliveryChargeInside || 0) : Number(config.deliveryChargeOutside || 0);
  const upsellAdded = body.upsellAdded ? 1 : 0;
  const upsellPrice = upsellAdded ? Number(body.upsellPrice || config.upsellOffer?.price || 290) : 0;
  const totalAmount = Number(offer.price) + delivery + upsellPrice;
  const id = `ORD-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "")}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  db.prepare(`INSERT INTO orders(id,page_id,full_name,mobile_number,address,city_area,selected_color,selected_size,selected_offer_id,quantity,product_price,upsell_added,upsell_price,delivery_fee,total_amount) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(id, pageRow.id, fullName, mobile, address, body.cityArea, color.bnName || color.name, size.name, offer.id, offer.quantity, offer.price, upsellAdded, upsellPrice, delivery, totalAmount);
  const order = db.prepare("SELECT * FROM orders WHERE id=?").get(id);
  res.status(201).json({ order: mapOrder(order) });
});
function mapOrder(o) {
  return { id: o.id, pageId: o.page_id, orderDate: o.created_at, fullName: o.full_name, mobileNumber: o.mobile_number, address: o.address, cityArea: o.city_area, selectedColor: o.selected_color, selectedSize: o.selected_size, selectedOfferId: o.selected_offer_id, quantity: o.quantity, productPrice: o.product_price, upsellAdded: Boolean(o.upsell_added), upsellPrice: Number(o.upsell_price || 0), deliveryFee: o.delivery_fee, totalAmount: o.total_amount, status: o.status };
}
app.get("/api/public/orders/track", (req, res) => {
  const query = String(req.query.query || "").trim();
  if (!query) return res.status(400).json({ message: "\u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u0985\u09A5\u09AC\u09BE \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0986\u0987\u09A1\u09BF \u09A6\u09BF\u09A8" });
  const cleanMobile = query.replace(/\D/g, "");
  let rows = [];
  if (cleanMobile.length >= 11) {
    rows = db.prepare("SELECT * FROM orders WHERE mobile_number LIKE ? ORDER BY created_at DESC").all(`%${cleanMobile.slice(-10)}%`);
  } else {
    rows = db.prepare("SELECT * FROM orders WHERE id LIKE ? OR mobile_number LIKE ? ORDER BY created_at DESC").all(`%${query}%`, `%${query}%`);
  }
  res.json({ orders: rows.map(mapOrder) });
});
var installStatusFile = path.join(dataDir, "installed.json");
app.get("/api/install/status", (_req, res) => {
  const isInstalled = fs.existsSync(installStatusFile);
  const nodeVersion = process.version;
  const nodeOk = Number(nodeVersion.slice(1).split(".")[0]) >= 18;
  const writeDirOk = fs.existsSync(uploadDir);
  const sqliteOk = true;
  let siteTitle = "\u09A8\u09C2\u09B0 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u09B9\u09BE\u0989\u09B8 (Noor Fashion)";
  if (isInstalled) {
    try {
      const data = JSON.parse(fs.readFileSync(installStatusFile, "utf-8"));
      siteTitle = data.siteTitle || siteTitle;
    } catch {
    }
  }
  res.json({
    installed: isInstalled,
    siteTitle,
    requirements: {
      nodeVersion,
      nodeOk,
      sqliteOk,
      writeDirOk,
      allOk: nodeOk && sqliteOk && writeDirOk
    }
  });
});
app.post("/api/install/setup", (req, res) => {
  const { siteTitle, adminEmail, adminPassword } = req.body || {};
  if (!adminEmail || !adminPassword || adminPassword.length < 6) {
    return res.status(400).json({ message: "\u09B8\u09A0\u09BF\u0995 \u0987\u09AE\u09C7\u0987\u09B2 \u098F\u09AC\u0982 \u0995\u09AE\u09AA\u0995\u09CD\u09B7\u09C7 \u09EC \u0985\u0995\u09CD\u09B7\u09B0\u09C7\u09B0 \u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1 \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8" });
  }
  const hashed = bcrypt.hashSync(adminPassword, 12);
  const existingUser = db.prepare("SELECT id FROM users WHERE email=?").get(String(adminEmail).toLowerCase());
  if (existingUser) {
    db.prepare("UPDATE users SET password_hash=?, name=? WHERE id=?").run(hashed, "Administrator", existingUser.id);
  } else {
    db.prepare("INSERT INTO users(email, password_hash, name) VALUES(?,?,?)").run(String(adminEmail).toLowerCase(), hashed, "Administrator");
  }
  fs.writeFileSync(installStatusFile, JSON.stringify({
    installed: true,
    siteTitle: siteTitle || "\u09A8\u09C2\u09B0 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u09B9\u09BE\u0989\u09B8 (Noor Fashion)",
    installedAt: (/* @__PURE__ */ new Date()).toISOString()
  }, null, 2), "utf-8");
  res.json({ success: true, message: "\u0987\u09A8\u09B8\u09CD\u099F\u09B2\u09C7\u09B6\u09A8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7!" });
});
app.get("/api/admin/orders", auth, (req, res) => {
  const pageId = String(req.query.pageId || "");
  const rows = pageId ? db.prepare("SELECT * FROM orders WHERE page_id=? ORDER BY created_at DESC").all(pageId) : db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
  res.json({ orders: rows.map(mapOrder) });
});
app.patch("/api/admin/orders/:id", auth, (req, res) => {
  const allowed = ["Pending", "Confirmed", "Shipped", "Cancelled"];
  if (!allowed.includes(req.body?.status)) return res.status(400).json({ message: "Invalid status" });
  db.prepare("UPDATE orders SET status=? WHERE id=?").run(req.body.status, req.params.id);
  const row = db.prepare("SELECT * FROM orders WHERE id=?").get(req.params.id);
  if (!row) return res.status(404).json({ message: "Order not found" });
  res.json({ order: mapOrder(row) });
});
var storage = multer.diskStorage({ destination: uploadDir, filename: (_r, f, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${path.extname(f.originalname).toLowerCase()}`) });
var upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (_r, f, cb) => cb(null, ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(f.mimetype)) });
app.post("/api/admin/upload", auth, upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Image \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8" });
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
});
app.get("/api/health", (_req, res) => res.json({ ok: true, time: (/* @__PURE__ */ new Date()).toISOString() }));
app.get(["/download/laravel-zip", "/laravel-ecommerce-landing-builder.zip"], (_req, res) => {
  const zipPath = path.join(root, "laravel-ecommerce-landing-builder.zip");
  if (fs.existsSync(zipPath)) {
    res.download(zipPath, "noor-fashion-laravel-11.zip");
  } else {
    res.status(404).send("ZIP file not found");
  }
});
app.use(express.static(path.join(root, "dist")));
app.get("*", (_req, res) => res.sendFile(path.join(root, "dist", "index.html")));
app.use((err, _req, res, _next) => res.status(500).json({ message: err?.message || "Server error" }));
var port = Number(process.env.PORT || 3e3);
app.listen(port, () => console.log(`Landing Page Builder running on http://localhost:${port}`));
