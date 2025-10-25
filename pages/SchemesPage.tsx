
import React from 'react';
import { MOCK_SCHEMES } from '../constants';
import { ArrowRight, BookOpen } from 'lucide-react';
import MotionPage from '../components/MotionPage';

const SchemesPage: React.FC = () => {
  return (
    <MotionPage>
      <div className="text-center mb-12">
        <BookOpen className="mx-auto h-16 w-16 text-brand-green" />
        <h1 className="mt-4 text-5xl font-extrabold text-brand-brown">Government Schemes & Programs</h1>
        <p className="mt-2 text-lg text-gray-600">Empowering the millet ecosystem through supportive policies.</p>
      </div>
      <div className="max-w-4xl mx-auto space-y-6">
        {MOCK_SCHEMES.map((scheme, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold text-brand-brown">{scheme.title}</h2>
            <p className="mt-2 text-gray-700">{scheme.description}</p>
            <a href={scheme.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-brand-green font-semibold hover:text-brand-green-dark">
              Learn More <ArrowRight size={18} />
            </a>
          </div>
        ))}
      </div>
    </MotionPage>
  );
};

export default SchemesPage;
