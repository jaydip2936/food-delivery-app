
import { Utensils, Heart, Award, Truck } from "lucide-react";

function About() {
  return (
    <div className="min-h-screen bg-[#fff5e8] text-[#32190d]">

      {/* About Header */}
      <section className="px-6 pt-16 pb-12">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-[#e87916] font-bold tracking-[4px] text-sm mb-3">
            ABOUT FOODZONE
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Good Food, Great Moments
          </h1>

          <p className="max-w-2xl mx-auto text-[#72543e] text-lg leading-8">
            Welcome to FoodZone, where delicious food, quality ingredients,
            and great service come together to make every meal special.
          </p>

        </div>
      </section>

      {/* About Content - No Image */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm">

          <h2 className="text-3xl font-bold mb-6 text-center">
            Who We Are
          </h2>

          <p className="text-[#72543e] leading-8 mb-5 text-center">
            FoodZone is a food delivery platform created to make enjoying
            delicious meals easier and more convenient. We bring together
            tasty food, simple ordering, and a smooth online experience.
          </p>

          <p className="text-[#72543e] leading-8 mb-6 text-center">
            From your favourite pizzas and burgers to sandwiches, drinks
            and desserts, we aim to make every order enjoyable. Our goal
            is to serve great taste with care and convenience.
          </p>

          <div className="flex justify-center items-center gap-3 text-[#e87916] font-bold">
            <Utensils size={24} />
            <span>Fresh Taste, Happy Moments!</span>
          </div>

        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">
              Why Choose FoodZone?
            </h2>

            <p className="text-[#72543e]">
              We focus on making your food experience better.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Quality */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
              <div className="bg-[#fff0dc] w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                <Award size={28} className="text-[#e87916]" />
              </div>

              <h3 className="text-xl font-bold mb-3">
                Quality Food
              </h3>

              <p className="text-gray-600 leading-7">
                We believe every meal should be delicious, satisfying,
                and prepared with care.
              </p>
            </div>

            {/* Customer */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
              <div className="bg-[#fff0dc] w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                <Heart size={28} className="text-[#e87916]" />
              </div>

              <h3 className="text-xl font-bold mb-3">
                Customer Satisfaction
              </h3>

              <p className="text-gray-600 leading-7">
                We aim to provide a friendly, convenient, and enjoyable
                experience with every order.
              </p>
            </div>

            {/* Delivery */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
              <div className="bg-[#fff0dc] w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                <Truck size={28} className="text-[#e87916]" />
              </div>

              <h3 className="text-xl font-bold mb-3">
                Easy Ordering
              </h3>

              <p className="text-gray-600 leading-7">
                Our simple online ordering system makes it easy to find
                your favourite food and place your order.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm text-center">

          <h2 className="text-3xl font-bold mb-5">
            Our Mission
          </h2>

          <p className="max-w-3xl mx-auto text-[#72543e] leading-8 text-lg">
            Our mission is to make food ordering simple, convenient,
            and enjoyable. We want to bring delicious meals closer to
            everyone and create happy moments through great food.
          </p>

        </div>
      </section>

    </div>
  );
}

export default About;
