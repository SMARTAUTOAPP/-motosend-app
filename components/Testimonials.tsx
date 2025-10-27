export default function Testimonials() {
  const testimonials = [
    {
      name: "Michael Rodriguez",
      role: "Automotive Technician",
      location: "Texas, USA",
      content: "This course transformed my career. I went from basic diagnostics to confidently repairing ECUs for multiple manufacturers. The hands-on approach and real-world examples made all the difference.",
      rating: 5
    },
    {
      name: "James Chen",
      role: "Workshop Owner",
      location: "California, USA",
      content: "Best investment I've made for my business. The ECU repair skills I learned have opened up a whole new revenue stream. The instructor's expertise is evident in every lesson.",
      rating: 5
    },
    {
      name: "Sarah Thompson",
      role: "Electronics Engineer",
      location: "Ontario, Canada",
      content: "As an engineer transitioning to automotive, this course provided the perfect bridge. The technical depth is impressive, and the practical applications are immediately useful.",
      rating: 5
    },
    {
      name: "Ahmed Hassan",
      role: "Independent Technician",
      location: "Dubai, UAE",
      content: "The module on manufacturer-specific systems was invaluable. I can now handle ECU repairs for Bosch, Delphi, and Continental systems with confidence. Highly recommended!",
      rating: 5
    },
    {
      name: "David Martinez",
      role: "Diagnostic Specialist",
      location: "Florida, USA",
      content: "The advanced diagnostics section alone was worth the price. I've solved problems that stumped me for years. The community support is also fantastic.",
      rating: 5
    },
    {
      name: "Robert Kim",
      role: "Auto Repair Shop Manager",
      location: "New York, USA",
      content: "Trained my entire team with this course. The quality is consistent, and the certificate adds credibility. Our ECU repair success rate has increased significantly.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of successful technicians who have mastered ECU repair
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.role}</div>
                <div className="text-sm text-gray-500">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Join 5,000+ Successful Students</h3>
            <p className="text-xl text-primary-100 mb-8">
              Start your journey to becoming an ECU repair expert today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#pricing" 
                className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                View Pricing
              </a>
              <a 
                href="#curriculum" 
                className="bg-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-800 transition-colors border-2 border-white/20"
              >
                See Full Curriculum
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
