
const Footer = () => {
  return (
    <>
      <section className="bg-[#151515] text-white py-14 px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Popular Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              POPULAR SERVICES
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>CAR REPAIRING SERVICE</li>
              <li>AC & ELECTRICAL SERVICES</li>
              <li>WHEEL ALIGNMENT</li>
              <li>INTERIOR CLEANING</li>
            </ul>
          </div>

          {/* More Services */}
          <div className="lg:pt-12">
            <ul className="space-y-4 text-gray-400">
              <li>DENTING & PAINTING</li>
              <li>CAR FOAM WASH</li>
              <li>WHEEL BALANCING</li>
              <li>CAR MODIFICATION</li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              GET IN TOUCH
            </h3>

            <ul className="space-y-5 text-gray-400">
              <li>📍 Belthra Road, Ballia (221715)</li>
              <li>📞 +91 9876542222</li>
              <li>✉️ carmotorslucknow@gmail.com</li>
            </ul>
          </div>

          {/* Find Us */}
          <div className="w-full min-w-0">
            <h3 className="text-xl font-bold mb-6">
              FIND US
            </h3>

            <div className="w-full h-[250px] rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps?q=Belthra%20Road%2C%20Ballia%2C%20Uttar%20Pradesh&output=embed"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Star Motors Location"
              />
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto border-t border-gray-700 mt-12 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Star Motors. All Rights Reserved.
          </p>
        </div>

      </section>
    </>
  );
};

export default Footer;
