import React from 'react';
import './QuoteBannerSection.css';

import gununganImg from '../assets/gunungan.png';
import awanJalan from '../assets/awan-jalan.png';

const QuoteBannerSection = () => {
  return (
    <section className="sr-quote-banner" aria-label="Kutipan Filosofi SI-RESIK">
      <div className="sr-quote-scene" aria-hidden="true">
        <img src={awanJalan} alt="" className="sr-q-cloud sr-q-cloud-1" />
        <img src={awanJalan} alt="" className="sr-q-cloud sr-q-cloud-2" />

        <div className="sr-q-mountain sr-q-mountain-back" />
        <div className="sr-q-mountain sr-q-mountain-mid" />
        <div className="sr-q-mountain sr-q-mountain-front" />

        <img src={gununganImg} alt="" className="sr-q-gunungan sr-q-g-small" />
        <img src={gununganImg} alt="" className="sr-q-gunungan sr-q-g-main" />

        <div className="sr-q-fade-left" />
      </div>

      <div className="sr-quote-content">
        <span className="sr-quote-mark" aria-hidden="true">&ldquo;</span>
        <blockquote className="sr-quote-text">
          Memasuh <br />
          Malaning Bumi&rdquo;
        </blockquote>
        <p className="sr-quote-sub">
          Menjaga kelestarian dari setiap residu. &mdash;
        </p>
      </div>
    </section>
  );
};

export default QuoteBannerSection;
