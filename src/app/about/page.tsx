export const metadata = {
  title: 'About',
  description: 'Learn about our story and passion for creating unforgettable event decor.',
};

export default function AboutPage() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold text-center mb-10">
          About Us
        </h1>

        <div className="prose prose-lg mx-auto">
          {/* TODO: Replace with your mom's actual story and photos */}
          <p>
            {/* This is where your mom's story goes. Event decor businesses
                thrive on personal connection — customers want to know the
                person behind the art. Include how she got started, what she
                loves about it, and what makes her approach unique. */}
            We believe every celebration deserves to feel extraordinary. What
            started as a passion for crafting beautiful party setups for family
            and friends has grown into a full-service event decor business
            serving the San Antonio community.
          </p>

          <p>
            From custom balloon garlands to themed backdrops and character
            standees, we pour creativity and care into every detail. Our
            goal is simple: make your vision come to life so you can focus
            on enjoying the moment.
          </p>
        </div>

        {/* Social proof */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { stat: '200+', label: 'Events Styled' },
            { stat: '5★',   label: 'Average Rating' },
            { stat: '3+',   label: 'Years of Experience' },
          ].map((item) => (
            <div key={item.label} className="p-6 bg-brand-50 rounded-xl">
              <div className="text-3xl font-display font-bold text-brand-600">
                {item.stat}
              </div>
              <div className="text-sm text-gray-600 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
