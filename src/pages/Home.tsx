import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, TrendingUp, Lock, Network, Award, Users as Users2, Code2, Zap, Target, BarChart3, Globe } from 'lucide-react';

const services = [
  {
    icon: Users,
    title: 'CEO Search',
    description: 'Identifying visionary leaders who align with your board and growth strategy',
  },
  {
    icon: BarChart3,
    title: 'CFO Placement',
    description: 'Financial architects who drive profitability and investor confidence',
  },
  {
    icon: Code2,
    title: 'CTO Recruitment',
    description: 'Technology leaders who scale platforms and lead engineering teams',
  },
  {
    icon: Zap,
    title: 'COO Hiring',
    description: 'Operational experts who execute at scale and optimize performance',
  },
  {
    icon: Users2,
    title: 'CHRO Search',
    description: 'People leaders who build culture, talent pipelines, and employer brand',
  },
  {
    icon: TrendingUp,
    title: 'CMO Placement',
    description: 'Marketing executives who grow revenue, brand, and market share',
  },
];

const roles = [
  'CEO', 'CFO', 'CTO', 'COO', 'CMO', 'CHRO', 'CIO', 'CPO', 'CCO', 'CSO',
  'CLO', 'CDO', 'VP Engineering', 'VP Sales', 'VP Marketing', 'VP Finance',
  'VP Operations', 'VP Product', 'General Counsel', 'Managing Director',
];

const industries = [
  'Technology & SaaS',
  'Financial Services & Fintech',
  'Healthcare & Life Sciences',
  'Consumer & Retail',
  'Manufacturing & Industrial',
  'Private Equity & Portfolio',
  'Real Estate & Infrastructure',
  'Education & EdTech',
  'Media & Entertainment',
  'Energy & Cleantech',
  'Logistics & Supply Chain',
  'Professional Services',
];

const timeline = [
  {
    day: 'Day 1–2',
    title: 'Mandate Briefing',
    description: 'Deep-dive with your leadership team to define role scope, culture fit, and success metrics',
  },
  {
    day: 'Day 3–6',
    title: 'Market Mapping',
    description: 'Identify and confidentially approach 50–100 qualified executives from our proprietary network',
  },
  {
    day: 'Day 7–10',
    title: 'Screening & Assessment',
    description: 'Structured interviews, psychometric profiling, and leadership assessments',
  },
  {
    day: 'Day 11–15',
    title: 'Shortlisting',
    description: 'Present 3–5 vetted candidates with full dossiers, reference checks, and compensation benchmarks',
  },
  {
    day: 'Day 16–20',
    title: 'Final Selection & Offer',
    description: 'Facilitate final interviews, negotiate offers, and manage transition planning',
  },
];

const differentiators = [
  {
    icon: Lock,
    title: 'Confidential Search',
    description: 'Discreet, NDA-protected process protecting both client and candidate identity',
  },
  {
    icon: Network,
    title: 'Proprietary Network',
    description: 'Access to 10,000+ pre-vetted CXO-level executives across industries',
  },
  {
    icon: Award,
    title: 'Guaranteed Placement',
    description: 'If a placed executive leaves within 12 months, we re-search at no cost',
  },
  {
    icon: Briefcase,
    title: 'Board-Level Advisors',
    description: 'Our team includes former CEOs, CHROs, and board members who understand the stakes',
  },
];

export function Home() {
  const [revealed, setRevealed] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-reveal-id');
            if (id) {
              setRevealed((prev) => [...new Set([...prev, id])]);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-reveal-id]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const getRevealClass = (id: string) => {
    return revealed.includes(id) ? 'revealed' : 'reveal';
  };

  return (
    <div className="pt-20 bg-white">
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              We Place C-Suite Leaders in 20 Days
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 animate-fade-in-up delay-200">
              Confidential. Structured. Fast-Track Executive Search for Growth-Stage and Enterprise Companies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link to="/company-request" className="btn-primary inline-block text-center">
                Submit a Hiring Mandate
              </Link>
              <Link to="/contact" className="btn-outline inline-block text-center">
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-gray-300">C-Suite Placements</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">20 Days</div>
              <div className="text-gray-300">Average Time-to-Hire</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-gray-300">Retention Rate at 12 Months</div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label flex justify-center">What We Do</div>
            <h2 className="section-heading text-center">Executive Search Services</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={i}
                  data-reveal-id={`service-${i}`}
                  className={`li-card reveal ${getRevealClass(`service-${i}`)}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <IconComponent size={40} className="text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label flex justify-center">Roles We Fill</div>
            <h2 className="section-heading text-center">C-Suite & Senior Leadership Roles</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {roles.map((role, i) => (
              <div
                key={i}
                data-reveal-id={`role-${i}`}
                className={`px-4 py-2 bg-blue-100 text-blue-900 rounded-full font-medium reveal ${getRevealClass(`role-${i}`)}`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {role}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label flex justify-center">Our Process</div>
            <h2 className="section-heading text-center">Your CXO, Hired in 20 Days</h2>
          </div>

          <div className="space-y-8">
            {timeline.map((step, i) => (
              <div
                key={i}
                data-reveal-id={`timeline-${i}`}
                className={`flex gap-8 reveal ${getRevealClass(`timeline-${i}`)}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white font-bold text-lg">
                    {i + 1}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{step.day}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mt-1 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label flex justify-center">Why Us</div>
            <h2 className="section-heading text-center">Why Leading Companies Trust Us</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {differentiators.map((diff, i) => {
              const IconComponent = diff.icon;
              return (
                <div
                  key={i}
                  data-reveal-id={`diff-${i}`}
                  className={`li-card reveal ${getRevealClass(`diff-${i}`)}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <IconComponent size={40} className="text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{diff.title}</h3>
                  <p className="text-gray-600">{diff.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="industries" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label flex justify-center">Industries</div>
            <h2 className="section-heading text-center">Sectors We Specialize In</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {industries.map((industry, i) => (
              <div
                key={i}
                data-reveal-id={`industry-${i}`}
                className={`li-card text-center py-8 reveal ${getRevealClass(`industry-${i}`)}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Globe size={32} className="text-blue-600 mb-3 mx-auto" />
                <h3 className="text-lg font-semibold text-gray-900">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Hire Your Next CXO?</h2>
          <p className="text-xl text-gray-300 mb-8">Tell us about your open role and we'll get started within 24 hours.</p>
          <Link to="/company-request" className="btn-primary inline-block">
            Submit a Hiring Mandate
          </Link>
        </div>
      </section>
    </div>
  );
}
