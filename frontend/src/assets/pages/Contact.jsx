
import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#fff5e8]">

      {/* Hero Section */}
      <section className="bg-[#fff5e8] text-[#32190d] text-center py-16 px-6">
        <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
        <p className="text-lg">
          We would love to hear from you!
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>

            <p className="text-gray-600 mb-8">
              Have questions about your food order? Contact our
              team and we will be happy to help.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <MapPin className="text-orange-500" size={28} />
                <div>
                  <h3 className="font-bold">Our Location</h3>
                  <p className="text-gray-600">Ahmedabad, Gujarat, India</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-orange-500" size={28} />
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-orange-500" size={28} />
                <div>
                  <h3 className="font-bold">Email</h3>
                  <p className="text-gray-600">support@foodie.com</p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-md space-y-5"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Send Us a Message
            </h2>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write Your Message"
              rows="5"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>

        </div>
      </section>
    </div>
  );
}

export default Contact;
