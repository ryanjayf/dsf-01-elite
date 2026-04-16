import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Play,
  Users,
  Award,
  ShoppingBag,
  TrendingUp,
  Video,
  Star,
  ChevronDown,
  Check,
  Share2,
  Wallet,
  Gift
} from 'lucide-react';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const membershipTiers = [
    {
      name: 'Bronze',
      price: '₱2,500',
      popular: false,
      benefits: ['3 hours video access', '5% shop discount', 'Basic badge', 'Referral eligible'],
      color: '#CD7F32'
    },
    {
      name: 'Silver',
      price: '₱5,000',
      popular: false,
      benefits: ['5 hours video access', '10% shop discount', 'Silver badge', 'Higher commissions'],
      color: '#C0C0C0'
    },
    {
      name: 'Gold',
      price: '₱10,000',
      popular: true,
      benefits: ['8 hours video access', '15% shop discount', 'Gold badge', 'Premium commissions'],
      color: '#C9A84C'
    },
    {
      name: 'Platinum',
      price: '₱20,000',
      popular: false,
      benefits: ['Unlimited video access', '25% shop discount', 'Platinum badge', 'Maximum commissions'],
      color: '#E5E4E2'
    }
  ];

  const videos = [
    { title: 'Salsa Fundamentals', tier: 'Silver+', duration: '45 min' },
    { title: 'Hip Hop Choreo', tier: 'Gold+', duration: '60 min' },
    { title: 'Contemporary Flow', tier: 'Silver+', duration: '30 min' },
    { title: 'Advanced Techniques', tier: 'Gold+', duration: '90 min' }
  ];

  const products = [
    { name: 'Video Credits Pack', memberPrice: '₱500', regularPrice: '₱750', discount: '33%' },
    { name: 'Private Lesson Voucher', memberPrice: '₱1,200', regularPrice: '₱1,800', discount: '33%' },
    { name: 'Certification Package', memberPrice: '₱3,000', regularPrice: '₱4,500', discount: '33%' }
  ];

  const testimonials = [
    { name: 'Maria Santos', tier: 'Gold', quote: 'The video library transformed my technique. Worth every peso!' },
    { name: 'Carlos Reyes', tier: 'Platinum', quote: 'Earned back my membership through referrals in 3 months.' },
    { name: 'Ana Cruz', tier: 'Silver', quote: 'Best dance community in the Philippines. Highly recommended!' }
  ];

  return (
    <div className="min-h-screen text-[var(--elite-white)]">
      {/* Sticky Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrollY > 100 ? 'rgba(13, 13, 13, 0.95)' : 'transparent',
          backdropFilter: scrollY > 100 ? 'blur(10px)' : 'none',
          borderBottom: scrollY > 100 ? '1px solid rgba(201, 168, 76, 0.1)' : 'none'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl tracking-tight" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)' }}>
            Dance Sport Fitness
          </div>
          <button
            className="px-8 py-3 rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]"
            style={{
              backgroundColor: 'var(--elite-gold)',
              color: 'var(--elite-black)',
              fontWeight: 600
            }}
          >
            Join Now
          </button>
        </div>
      </motion.nav>

      {/* SECTION 1 - Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            opacity: heroOpacity,
            scale: heroScale
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--elite-black)]" />
          <img
            src="https://images.unsplash.com/photo-1756571601007-95b0a78f5d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Dancer in motion"
            className="w-full h-full object-cover opacity-60"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.h1
            className="text-7xl md:text-8xl lg:text-9xl mb-6"
            style={{
              fontFamily: 'var(--font-family-serif)',
              color: 'var(--elite-white)',
              fontWeight: 700,
              lineHeight: 1.1
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Dance. Grow. Earn.
          </motion.h1>

          <motion.p
            className="text-sm tracking-[0.3em] uppercase mb-12"
            style={{ color: 'var(--elite-gold)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            The Philippines' Premier Dance Community — One Lifetime Membership. Infinite Possibilities.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <button
              className="px-10 py-4 rounded-sm text-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.6)]"
              style={{
                backgroundColor: 'var(--elite-gold)',
                color: 'var(--elite-black)',
                fontWeight: 600
              }}
            >
              Join as a Member
            </button>
            <button
              className="px-10 py-4 rounded-sm text-lg border transition-all duration-300 hover:bg-white/5"
              style={{
                borderColor: 'var(--elite-gold)',
                color: 'var(--elite-gold)'
              }}
            >
              Explore the Platform
            </button>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} style={{ color: 'var(--elite-gold)' }} />
        </motion.div>
      </section>

      {/* SECTION 2 - Trust Bar */}
      <section className="py-8 border-y" style={{ borderColor: 'rgba(201, 168, 76, 0.2)', backgroundColor: 'var(--elite-surface)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)' }}>500+</div>
              <div className="text-sm text-gray-400">Active Members</div>
            </div>
            <div className="border-l" style={{ borderColor: 'rgba(201, 168, 76, 0.2)' }}>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)' }}>4</div>
              <div className="text-sm text-gray-400">Membership Tiers</div>
            </div>
            <div className="border-l" style={{ borderColor: 'rgba(201, 168, 76, 0.2)' }}>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)' }}>100+</div>
              <div className="text-sm text-gray-400">Exclusive Videos</div>
            </div>
            <div className="border-l" style={{ borderColor: 'rgba(201, 168, 76, 0.2)' }}>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)' }}>GCash</div>
              <div className="text-sm text-gray-400">& PayPal Payouts</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - Value Proposition */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-5xl md:text-6xl text-center mb-20"
            style={{ fontFamily: 'var(--font-family-serif)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Everything a Dancer Needs — in One Platform
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Video, title: 'Dance Videos', desc: 'Exclusive library of professional choreography and technique tutorials' },
              { icon: TrendingUp, title: 'Community Earnings', desc: 'Build your network and earn commissions through our referral system' },
              { icon: Award, title: 'Certified Training', desc: 'Achievement badges and certifications recognized across the Philippines' }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="p-8 rounded-lg backdrop-blur-sm border transition-all duration-300 hover:border-[var(--elite-gold)] hover:shadow-[0_0_30px_rgba(201,168,76,0.2)]"
                style={{
                  backgroundColor: 'rgba(26, 26, 26, 0.5)',
                  borderColor: 'rgba(201, 168, 76, 0.1)'
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(201, 168, 76, 0.1)' }}>
                  <item.icon size={32} style={{ color: 'var(--elite-gold)' }} />
                </div>
                <h3 className="text-2xl mb-3" style={{ fontFamily: 'var(--font-family-serif)' }}>{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - Membership Tiers */}
      <section className="py-32 px-6" style={{ backgroundColor: 'var(--elite-surface)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl text-center mb-4" style={{ fontFamily: 'var(--font-family-serif)' }}>
              Choose Your Membership. Own It for Life.
            </h2>
            <p className="text-center text-gray-400 mb-16">One-time payment. No renewals. No hidden fees.</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {membershipTiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                className="relative p-8 rounded-lg border transition-all duration-300 cursor-pointer group"
                style={{
                  backgroundColor: 'var(--elite-black)',
                  borderColor: tier.popular ? 'var(--elite-gold)' : 'rgba(201, 168, 76, 0.1)'
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{
                  y: -8,
                  boxShadow: `0 20px 60px rgba(${tier.color === '#C9A84C' ? '201, 168, 76' : '255, 255, 255'}, 0.2)`
                }}
              >
                {tier.popular && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs tracking-wider"
                    style={{ backgroundColor: 'var(--elite-gold)', color: 'var(--elite-black)', fontWeight: 600 }}
                  >
                    MOST POPULAR
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-family-serif)', color: tier.color }}>
                    {tier.name}
                  </h3>
                  <div className="text-4xl mb-2" style={{ fontFamily: 'var(--font-family-serif)', fontWeight: 700 }}>
                    {tier.price}
                  </div>
                  <div className="text-xs text-gray-500">One-time payment</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0" style={{ color: tier.color }} />
                      <span className="text-gray-300">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="w-full py-3 rounded-sm transition-all duration-300"
                  style={{
                    backgroundColor: tier.popular ? 'var(--elite-gold)' : 'transparent',
                    border: tier.popular ? 'none' : '1px solid rgba(201, 168, 76, 0.3)',
                    color: tier.popular ? 'var(--elite-black)' : 'var(--elite-gold)',
                    fontWeight: 600
                  }}
                >
                  Get {tier.name}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - Video Library */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl text-center mb-6" style={{ fontFamily: 'var(--font-family-serif)' }}>
              Unlock Hours of Exclusive Dance Content
            </h2>
            <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
              Silver members unlock 5 hours. Gold unlocks 8 hours. Your membership — your library.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {videos.map((video, i) => (
              <motion.div
                key={i}
                className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer"
                style={{ backgroundColor: 'var(--elite-surface)' }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={`https://images.unsplash.com/photo-1524330685423-3e1966445abe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600`}
                  alt={video.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

                <div className="absolute top-3 right-3 px-2 py-1 rounded text-xs" style={{ backgroundColor: 'var(--elite-gold)', color: 'var(--elite-black)', fontWeight: 600 }}>
                  {video.tier}
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--elite-gold)' }}>
                    <Play size={24} style={{ color: 'var(--elite-black)' }} fill="currentColor" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-lg mb-1" style={{ fontFamily: 'var(--font-family-serif)' }}>{video.title}</h4>
                  <p className="text-xs text-gray-400">{video.duration}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button
              className="px-10 py-4 rounded-sm text-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.5)]"
              style={{
                backgroundColor: 'var(--elite-gold)',
                color: 'var(--elite-black)',
                fontWeight: 600
              }}
            >
              View Full Library
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6 - Referral / Earn */}
      <section className="py-32 px-6" style={{ backgroundColor: 'var(--elite-surface)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <svg viewBox="0 0 400 300" className="w-full">
                  <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: 'var(--elite-gold)', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: 'var(--elite-champagne)', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>

                  <circle cx="200" cy="50" r="30" fill="url(#goldGradient)" opacity="0.9" />
                  <text x="200" y="58" textAnchor="middle" fill="var(--elite-black)" fontSize="14" fontWeight="600">You</text>

                  <line x1="200" y1="80" x2="120" y2="140" stroke="var(--elite-gold)" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="200" y1="80" x2="280" y2="140" stroke="var(--elite-gold)" strokeWidth="2" strokeDasharray="5,5" />

                  <circle cx="120" cy="160" r="25" fill="var(--elite-gold)" opacity="0.7" />
                  <text x="120" y="167" textAnchor="middle" fill="var(--elite-black)" fontSize="12" fontWeight="600">Friend</text>

                  <circle cx="280" cy="160" r="25" fill="var(--elite-gold)" opacity="0.7" />
                  <text x="280" y="167" textAnchor="middle" fill="var(--elite-black)" fontSize="12" fontWeight="600">Friend</text>

                  <line x1="120" y1="185" x2="80" y2="235" stroke="var(--elite-gold)" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.5" />
                  <line x1="120" y1="185" x2="160" y2="235" stroke="var(--elite-gold)" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.5" />
                  <line x1="280" y1="185" x2="240" y2="235" stroke="var(--elite-gold)" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.5" />
                  <line x1="280" y1="185" x2="320" y2="235" stroke="var(--elite-gold)" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.5" />

                  <circle cx="80" cy="250" r="20" fill="var(--elite-gold)" opacity="0.5" />
                  <circle cx="160" cy="250" r="20" fill="var(--elite-gold)" opacity="0.5" />
                  <circle cx="240" cy="250" r="20" fill="var(--elite-gold)" opacity="0.5" />
                  <circle cx="320" cy="250" r="20" fill="var(--elite-gold)" opacity="0.5" />
                </svg>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl mb-6" style={{ fontFamily: 'var(--font-family-serif)' }}>
                Refer. Build. Earn.
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Share your passion and build your network. Every member you refer earns you commissions.
                Track your genealogy tree, withdraw via GCash, PayPal, or bank transfer.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(201, 168, 76, 0.1)' }}>
                    <Share2 size={20} style={{ color: 'var(--elite-gold)' }} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Share Your Link</h4>
                    <p className="text-sm text-gray-400">Get your unique referral code and start inviting</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(201, 168, 76, 0.1)' }}>
                    <Users size={20} style={{ color: 'var(--elite-gold)' }} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Build Your Network</h4>
                    <p className="text-sm text-gray-400">Watch your community grow across multiple levels</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(201, 168, 76, 0.1)' }}>
                    <Wallet size={20} style={{ color: 'var(--elite-gold)' }} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Earn Commissions</h4>
                    <p className="text-sm text-gray-400">Withdraw earnings anytime via verified payout methods</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-4 rounded-lg" style={{ backgroundColor: 'rgba(201, 168, 76, 0.1)', borderLeft: '3px solid var(--elite-gold)' }}>
                <Gift size={20} style={{ color: 'var(--elite-gold)' }} />
                <p className="text-sm"><span style={{ color: 'var(--elite-gold)', fontWeight: 600 }}>Bonus:</span> Earn a FREE Dance Class for Every Member You Refer</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7 - Shop Preview */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl text-center mb-6" style={{ fontFamily: 'var(--font-family-serif)' }}>
              Shop Made for Members — Open to Everyone
            </h2>
            <p className="text-center text-gray-400 mb-16">Members enjoy exclusive discounts on all products</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <motion.div
                key={i}
                className="p-8 rounded-lg border transition-all duration-300 hover:border-[var(--elite-gold)]"
                style={{
                  backgroundColor: 'var(--elite-surface)',
                  borderColor: 'rgba(201, 168, 76, 0.1)'
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="mb-6">
                  <ShoppingBag size={40} style={{ color: 'var(--elite-gold)' }} />
                </div>
                <h3 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-family-serif)' }}>{product.name}</h3>

                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)', fontWeight: 700 }}>
                    {product.memberPrice}
                  </span>
                  <span className="text-lg text-gray-500 line-through">{product.regularPrice}</span>
                </div>

                <div className="text-sm mb-6" style={{ color: 'var(--elite-champagne)' }}>
                  Save {product.discount} as a member
                </div>

                <button
                  className="w-full py-3 rounded-sm border transition-all duration-300 hover:bg-white/5"
                  style={{ borderColor: 'var(--elite-gold)', color: 'var(--elite-gold)' }}
                >
                  Add to Cart
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 - Testimonials */}
      <section className="py-32 px-6 relative overflow-hidden" style={{ backgroundColor: 'var(--elite-surface)' }}>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23C9A84C" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.h2
            className="text-5xl md:text-6xl text-center mb-20"
            style={{ fontFamily: 'var(--font-family-serif)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Trusted by Dancers Across the Philippines
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                className="p-8 rounded-lg backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(13, 13, 13, 0.5)' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--elite-gold)" style={{ color: 'var(--elite-gold)' }} />
                  ))}
                </div>

                <p className="text-lg mb-6 leading-relaxed italic" style={{ color: 'var(--elite-champagne)' }}>
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl" style={{ backgroundColor: 'var(--elite-gold)', color: 'var(--elite-black)', fontFamily: 'var(--font-family-serif)' }}>
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm" style={{ color: 'var(--elite-gold)' }}>{testimonial.tier} Member</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 - Final CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1530234332485-f2c7355bd1ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Dance background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--elite-black)] via-[var(--elite-black)]/80 to-[var(--elite-black)]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2
            className="text-6xl md:text-7xl mb-8"
            style={{
              fontFamily: 'var(--font-family-serif)',
              background: 'linear-gradient(135deg, var(--elite-gold) 0%, var(--elite-champagne) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Your Dance Journey Starts Here.
          </motion.h2>

          <motion.p
            className="text-xl text-gray-300 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join the Philippines' most exclusive dance community. One payment. Lifetime access.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button
              className="px-16 py-5 rounded-sm text-xl mb-4 transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.8)] hover:scale-105"
              style={{
                backgroundColor: 'var(--elite-gold)',
                color: 'var(--elite-black)',
                fontWeight: 700
              }}
            >
              Join Now — Lifetime Membership
            </button>
            <p className="text-sm text-gray-500">Accepted via PayPal, GCash, and Major Banks</p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 10 - Footer */}
      <footer className="py-16 px-6 border-t" style={{ backgroundColor: 'var(--elite-black)', borderColor: 'rgba(201, 168, 76, 0.1)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl mb-4" style={{ fontFamily: 'var(--font-family-serif)', color: 'var(--elite-gold)' }}>
                Dance Sport Fitness
              </div>
              <p className="text-sm text-gray-500">The Philippines' premier dance community platform</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Membership Tiers</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Video Library</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Referral Program</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Shop</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Payment Methods</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[var(--elite-gold)] transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t text-center text-sm text-gray-600" style={{ borderColor: 'rgba(201, 168, 76, 0.1)' }}>
            <p>© 2026 Dance Sport Fitness. All rights reserved. | KYC-Verified Platform</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
