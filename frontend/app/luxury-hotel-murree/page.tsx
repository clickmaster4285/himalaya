"use client";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { 
  Star, 
  Sparkles, 
  MapPin, 
  Users, 
  Clock, 
  CheckCircle, 
  Phone, 
  Mail, 
  Calendar,
  Shield,
  Crown,
  GlassWater,
  Car,
  Wifi,
  Bed,
  Utensils,
  Heart,
  Building
} from "lucide-react";

const luxuryHotelSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Luxury Hotel in Murree - Himalaya Villas",
  "description": "Ultra-luxury accommodations in Murree with premium suites, personalised service, fine dining, and exclusive amenities for discerning travelers.",
  "serviceType": "Luxury Accommodation",
  "offers": {
    "@type": "Offer",
    "price": "27000",
    "priceCurrency": "PKR",
    "description": "Luxury rooms from PKR 27,000 per night with breakfast for two; the 4-bedroom Himalaya Luxury Villa is PKR 99,000 per night"
  },
  "areaServed": {
    "@type": "Place",
    "name": "Murree Hills, Bhurban"
  }
};

export default function LuxuryHotelMurreePage() {
  const [selectedSuite, setSelectedSuite] = useState("presidential");

  const luxurySuites = [
    {
      id: "presidential",
      name: "Himalaya Luxury Villa",
      description: "Our top-tier villa: 4 bedrooms with private gardens and mountain views. Breakfast for two included with every room.",
      price: "99,000",
      image: "/assets/villa-presidential.jpg",
      features: [
        "4 Bedrooms",
        "Private Gardens",
        "Mountain Views",
        "Breakfast for Two per Room",
        "Outdoor Cinema on the Estate"
      ],
      icon: <Crown className="w-6 h-6" />,
      size: "4 bedrooms",
      capacity: "Up to 3 guests per room"
    },
    {
      id: "royal",
      name: "Rakaposhi Villa",
      description: "A whole villa of 5 executive rooms for larger families and groups. Breakfast for two included with every room.",
      price: "70,000",
      image: "/assets/villa-presidential-real.jpg",
      features: [
        "5 Executive Rooms",
        "Whole-Villa Booking",
        "Mountain Views",
        "Breakfast for Two per Room"
      ],
      icon: <Star className="w-6 h-6" />,
      size: "5 executive rooms",
      capacity: "Up to 3 guests per room"
    },
    {
      id: "penthouse",
      name: "Himalaya Apartment",
      description: "A 2-bedroom apartment for small families. Breakfast for two included with every room.",
      price: "60,000",
      image: "/assets/villa-penthouse.jpg",
      features: [
        "2 Bedrooms",
        "Mountain Views",
        "Breakfast for Two per Room",
        "Outdoor Cinema on the Estate"
      ],
      icon: <Sparkles className="w-6 h-6" />,
      size: "2 bedrooms",
      capacity: "Up to 3 guests per room"
    },
    {
      id: "executive",
      name: "Rakaposhi Executive Suite",
      description: "A suite with a bedroom and living area, with breakfast for two included. Luxury rooms are also available from PKR 27,000.",
      price: "45,000",
      image: "/assets/villa-alpine.jpg",
      features: [
        "1 Bedroom + Living Area",
        "Breakfast for Two",
        "Mountain Views"
      ],
      icon: <Building className="w-6 h-6" />,
      size: "1 bedroom + living area",
      capacity: "4 Adults (+2 extra mattresses)"
    }
  ];

  const luxuryServices = [
    {
      title: "Dedicated Staff",
      description: "Attentive estate staff for all your needs and requests.",
      image: "/assets/gallery-interior.jpg",
      icon: <Shield className="w-5 h-5" />
    },
    {
      title: "Private Chef",
      description: "Personal chef creating gourmet meals tailored to your preferences.",
      image: "/assets/blog-bhurban-terrace-dining-dusk.png",
      icon: <Utensils className="w-5 h-5" />
    },
    {
      title: "Luxury Transport",
      description: "About 1 hour 20 minutes from Islamabad; ask us on WhatsApp about getting here.",
      image: "/assets/gallery-exterior.jpg",
      icon: <Car className="w-5 h-5" />
    },
    {
      title: "Outdoor Cinema",
      description: "A full outdoor movie setup on the estate for evenings under the mountain sky.",
      image: "/assets/gallery-sunlight.jpg",
      icon: <Heart className="w-5 h-5" />
    }
  ];

  const testimonials = [
    {
      name: "Mr. Ahmed Khan",
      text: "The Himalaya Luxury Villa exceeded all expectations. The service and attention to detail were simply outstanding. Truly 5-star luxury.",
      rating: 5,
      suite: "Himalaya Luxury Villa",
      title: "CEO, Tech Corporation"
    },
    {
      name: "Mrs. Sarah Malik",
      text: "Our stay in the Rakaposhi Villa was magical. Every moment was filled with comfort, and the views were absolutely stunning.",
      rating: 5,
      suite: "Rakaposhi Villa",
      title: "Business Owner"
    },
    {
      name: "Mr. Omar Shah",
      text: "Our luxury room had the most breathtaking views I've ever seen. Perfect for a romantic getaway.",
      rating: 5,
      suite: "Luxury Room",
      title: "Investment Banker"
    }
  ];

  const luxuryAmenities = [
    {
      icon: <Crown className="w-8 h-8" />,
      title: "Personalised Service",
      description: "Attentive staff on hand for all your needs and requests."
    },
    {
      icon: <GlassWater className="w-8 h-8" />,
      title: "Beverage Lounge",
      description: "Signature mocktails, fresh juices, Kashmiri chai, and specialty coffee."
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Luxury Transport",
      description: "About 1 hour 20 minutes from Islamabad, at Mohra Iswal near Kashmiri Bazar, Bhurban."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Private Stays",
      description: "Private rooms and villas with secure access. Groups that want the whole estate to themselves can book the full estate."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(luxuryHotelSchema) }} />
      
      {/* Hero Section */}
      <section className="relative h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="/assets/murree-luxury-resort.jpg" 
            alt="Luxury Hotel in Murree"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-purple-800/60 to-transparent" />
        </div>
        
        <div className="relative z-10 h-full flex items-center px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="w-6 h-6 text-purple-300" />
              <span className="text-purple-300 font-semibold tracking-wide">ULTRA LUXURY</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Luxury Hotel in Murree
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Experience unparalleled luxury with premium suites, personalised service, fine dining, 
              and exclusive amenities in the heart of the Himalayan mountains.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 transition">
                Book Luxury Suite
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition">
                Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Stats */}
      <section className="bg-purple-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-purple-300 mb-2">5-Star</div>
            <div className="text-sm">Luxury Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-300 mb-2">22</div>
            <div className="text-sm">Private Rooms</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-300 mb-2">4.8</div>
            <div className="text-sm">Google Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-300 mb-2">VIP</div>
            <div className="text-sm">Experience</div>
          </div>
        </div>
      </section>

      {/* Luxury Suites */}
      <section className="py-16 bg-[#faf7f1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Villas, Apartment and Rooms</h2>
            <p className="text-lg text-neutral-600">22 rooms across 3 villas, 3 apartments and a separate apartment, booked by the room, the villa, or the full estate (PKR 229,000)</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {luxurySuites.map((suite) => (
              <div 
                key={suite.id}
                onClick={() => setSelectedSuite(suite.id)}
                className={`bg-white rounded-xl overflow-hidden cursor-pointer transition-all ${
                  selectedSuite === suite.id ? 'ring-2 ring-purple-500 shadow-lg transform scale-105' : 'shadow-md hover:shadow-lg'
                }`}
              >
                <div className="relative h-48">
                  <Image 
                    src={suite.image} 
                    alt={suite.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-purple-500">{suite.icon}</div>
                    <h3 className="text-xl font-bold text-neutral-900">{suite.name}</h3>
                  </div>
                  <div className="mb-4">
                    <div className="text-2xl font-bold text-purple-600 mb-1">PKR {suite.price}</div>
                    <div className="text-sm text-neutral-500">per night</div>
                  </div>
                  <p className="text-neutral-600 text-sm mb-4">{suite.description}</p>
                  <div className="flex justify-between text-xs text-neutral-500">
                    <span>{suite.size}</span>
                    <span>{suite.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Exclusive Luxury Services</h2>
            <p className="text-lg text-neutral-600">Premium services designed for discerning guests</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {luxuryServices.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden">
                <div className="relative h-40">
                  <Image 
                    src={service.image} 
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-purple-500">{service.icon}</div>
                    <h3 className="text-lg font-bold text-neutral-900">{service.title}</h3>
                  </div>
                  <p className="text-neutral-600 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Amenities */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Unmatched Luxury Amenities</h2>
            <p className="text-lg text-neutral-600">Every detail crafted for the ultimate luxury experience</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {luxuryAmenities.map((amenity, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition">
                <div className="text-purple-500 mb-4">{amenity.icon}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{amenity.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For Luxury Travelers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">For the Discerning Traveler</h2>
              <p className="text-lg text-neutral-600 mb-8">
                Our luxury accommodations are designed for those who expect nothing less than perfection, 
                offering unparalleled comfort, privacy, and personalized service.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
                    <Crown className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">Business Executives</h3>
                    <p className="text-neutral-600">Executive rooms from PKR 16,000 per night and a conference hall at PKR 30,000 per day.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">Romantic Getaways</h3>
                    <p className="text-neutral-600">Intimate luxury suites with romantic setups and exclusive experiences.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
                    <Star className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">Luxury Seekers</h3>
                    <p className="text-neutral-600">Ultimate luxury experiences with personalised service and premium amenities.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-96">
              <Image 
                src="/assets/murree-snowy-peaks.jpg" 
                alt="Luxury Mountain View"
                fill
                className="object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#faf7f1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Elite Guest Experiences</h2>
            <p className="text-lg text-neutral-600">Testimonials from our distinguished guests</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-purple-500 fill-current" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-neutral-900">{testimonial.name}</div>
                  <div className="text-sm text-neutral-500">{testimonial.title}</div>
                  <div className="text-xs text-purple-600 mt-1">{testimonial.suite}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Exclusive Booking Process</h2>
            <p className="text-lg text-neutral-600">Personalized service from inquiry to check-in</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Personal Consultation</h3>
              <p className="text-neutral-600 text-sm">Dedicated luxury consultant</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Suite Selection</h3>
              <p className="text-neutral-600 text-sm">Choose your luxury suite</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Customization</h3>
              <p className="text-neutral-600 text-sm">Personalize your experience</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Luxury Arrival</h3>
              <p className="text-neutral-600 text-sm">VIP check-in experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience Ultimate Luxury</h2>
          <p className="text-xl text-white/90 mb-8">
            Allow us to create an unforgettable luxury experience tailored to your exact specifications in the pristine mountains of Murree.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-neutral-100 transition flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              VIP Line: +92 304 567 9000
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              Email Concierge
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
