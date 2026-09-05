import React, { useEffect, useRef, useState } from 'react';
import './TestimonialsSection.css';

const testimonials = [
  {
    headline: 'Excellent support throughout the entire process',
    rating: 5,
    text: 'Excellent support throughout the entire process. They explained everything to us in great detail and constantly advised us throughout the process. Thanks to them, we now have approval.',
    author: 'Paola Acevedo'
  },
  {
    headline: 'The best decision of 2024 for my family and me',
    rating: 5,
    text: 'The best decision of 2024 for my family and me was choosing our immigration team. Professionalism, expertise, responsibility, and results. 100% recommended.',
    author: 'Hector La Rosa'
  },
  {
    headline: 'Within 7 months, I had my EB2 approved for national interest',
    rating: 5,
    text: 'The process was excellent!!! Within 7 months, I had my EB2 approved for national interest and in the next 7 months, I had my green card in my hands!!! Communication was always good, and they helped me with everything, I recommend them 100%!!',
    author: 'Laura Lucia Gavilan'
  },
  {
    headline: 'Amazing team with outstanding professionalism',
    rating: 5,
    text: 'Amazing team with outstanding professionalism. They genuinely communicate clearly at every level of the process.',
    author: 'Victor Ordoñez'
  }
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className={`testimonials-section ${isVisible ? 'in-view' : ''}`} id="reviews" ref={sectionRef}>
      <div className="testimonials-container">
        
        <h2 className="testimonials-main-title">
          What Clients Say About Our Immigration Specialists
        </h2>

        <div className="testimonials-grid">
          {testimonials.map((item, idx) => (
            <div className={`testimonial-card card-delay-${idx + 1}`} key={idx}>
              <h3 className="testimonial-headline">{item.headline}</h3>
              
              <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                {'★'.repeat(item.rating)}
              </div>

              <p className="testimonial-text">{item.text}</p>

              <div className="testimonial-author">{item.author}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
