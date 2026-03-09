"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Shield, Zap, Network, TrendingUp, Lock, Smartphone, CheckCircle, Sparkles, DollarSign, Rocket, Star, Crown, Quote, Link, Clock } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="compact"
      sizing="medium"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="CryptoVault"
          navItems={[
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "Security", id: "about" },
            { name: "Resources", id: "faq" }
          ]}
          button={{
            text: "Launch App",            href: "https://app.cryptovault.io"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="The Future of Cryptocurrency Trading"
          description="Experience premium cryptocurrency trading with industry-leading security, lightning-fast execution, and institutional-grade tools. Join thousands of traders who trust CryptoVault for their digital asset management."
          tag="Premium Crypto Platform"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          testimonials={[
            {
              name: "Alex Chen",              handle: "Professional Trader",              testimonial: "CryptoVault transformed how I manage my portfolio. The security is unmatched and execution is lightning-fast.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/professional-headshot-of-a-satisfied-cry-1773023818421-93c1e6c4.png?_wi=1"
            },
            {
              name: "Sarah Johnson",              handle: "Blockchain Developer",              testimonial: "The API integration is seamless. Perfect for building sophisticated trading bots and applications.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/portrait-of-a-blockchain-developer-or-te-1773023818181-7057c911.png?_wi=1"
            },
            {
              name: "Marcus Williams",              handle: "Crypto Investor",              testimonial: "Best platform for serious traders. The tools and analytics give me complete control over my assets.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/professional-photo-of-a-financial-adviso-1773023819976-aecb2806.png?_wi=1"
            }
          ]}
          testimonialRotationInterval={5000}
          useInvertedBackground={false}
          buttons={[
            { text: "Start Trading", href: "https://app.cryptovault.io/signup" },
            { text: "View Demo", href: "#features" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/a-stunning-premium-cryptocurrency-tradin-1773023818836-0f1825c0.png"
          imageAlt="Premium cryptocurrency trading dashboard"
          imagePosition="right"
          mediaAnimation="blur-reveal"
          fixedMediaHeight={true}
          showMarqueeCard={true}
          marqueeItems={[
            { type: "text-icon", text: "Industry Leading Security", icon: Shield },
            { type: "text-icon", text: "Lightning Fast Execution", icon: Zap },
            { type: "text-icon", text: "24/7 Support", icon: Clock },
            { type: "text-icon", text: "Institutional Grade Tools", icon: TrendingUp }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureHoverPattern
          title="Powerful Features Built for Success"
          description="Discover what makes CryptoVault the preferred choice for professional traders and institutions worldwide"
          tag="Core Features"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          features={[
            {
              icon: Shield,
              title: "Military-Grade Security",              description: "Multi-signature wallets, cold storage, and advanced encryption protect your assets 24/7 with industry-leading security protocols."
            },
            {
              icon: Zap,
              title: "Lightning Fast Execution",              description: "Execute trades in milliseconds with our optimized order routing and direct market access to major exchanges."
            },
            {
              icon: Network,
              title: "Decentralized Architecture",              description: "Trade on multiple blockchains simultaneously with our decentralized infrastructure ensuring maximum uptime and reliability."
            },
            {
              icon: TrendingUp,
              title: "Advanced Analytics",              description: "Real-time market data, advanced charting tools, and AI-powered insights to make informed trading decisions."
            },
            {
              icon: Lock,
              title: "Regulatory Compliance",              description: "Fully compliant with global financial regulations and KYC/AML requirements for institutional trust."
            },
            {
              icon: Smartphone,
              title: "Mobile First Design",              description: "Trade on the go with our native iOS and Android apps featuring full trading functionality and push notifications."
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Learn More", href: "#" }
          ]}
          buttonAnimation="slide-up"
          gradientClassName="bg-gradient-to-r from-accent via-primary-cta to-background-accent"
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Our Story"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="Built by traders, for traders. CryptoVault emerged from a vision to revolutionize how people trade and secure digital assets."
          description="Founded by leading cryptocurrency experts"
          subdescription="2024 - Trusted by 500,000+ traders worldwide"
          icon={CheckCircle}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/a-professional-portrait-of-a-successful--1773023818609-de93dace.png"
          imageAlt="CryptoVault Team"
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Choose Your Trading Plan"
          description="Select the perfect plan to match your trading needs and investment goals"
          tag="Transparent Pricing"
          tagIcon={DollarSign}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          plans={[
            {
              id: "starter",              badge: "Getting Started",              badgeIcon: Rocket,
              price: "Free",              subtitle: "Perfect for beginners exploring crypto trading",              buttons: [
                { text: "Start Free", href: "https://app.cryptovault.io/signup" }
              ],
              features: [
                "Access to basic trading tools",                "Real-time market data",                "Community support",                "Mobile app access",                "Paper trading account"
              ]
            },
            {
              id: "pro",              badge: "Most Popular",              badgeIcon: Star,
              price: "$29/month",              subtitle: "Ideal for active traders and professionals",              buttons: [
                { text: "Upgrade to Pro", href: "https://app.cryptovault.io/upgrade" }
              ],
              features: [
                "Advanced charting and analysis",                "Priority customer support",                "API access for bots",                "Lower trading fees (0.1%)",                "Advanced portfolio management",                "Automated trading strategies"
              ]
            },
            {
              id: "elite",              badge: "Premium",              badgeIcon: Crown,
              price: "$99/month",              subtitle: "For institutional traders and funds",              buttons: [
                { text: "Get Elite Access", href: "https://app.cryptovault.io/contact-sales" }
              ],
              features: [
                "Dedicated account manager",                "Institutional-grade tools",                "Custom API solutions",                "Lowest trading fees (0.01%)",                "White-label solutions",                "Priority execution and support",                "Multi-signature wallet management"
              ]
            }
          ]}
          buttons={[
            { text: "View Full Comparison", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Platform Growth & Achievement"
          description="Our rapid expansion demonstrates trust and success in the crypto community"
          tag="By The Numbers"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          metrics={[
            {
              id: "1",              value: "500K+",              title: "Active Traders",              items: [
                "Trading across 50+ countries",                "Daily volume exceeding $2B"
              ]
            },
            {
              id: "2",              value: "$50B",              title: "Total Assets Under Management",              items: [
                "Secure custody solutions",                "Insurance protection included"
              ]
            },
            {
              id: "3",              value: "99.9%",              title: "Platform Uptime",              items: [
                "Enterprise-grade infrastructure",                "Global server redundancy"
              ]
            },
            {
              id: "4",              value: "2.5M",              title: "Transactions Daily",              items: [
                "Average execution: 50ms",                "Zero failed orders"
              ]
            }
          ]}
          buttons={[
            { text: "See Full Stats", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="Trusted by Professional Traders"
          description="See what leading traders and institutions are saying about CryptoVault"
          tag="Client Testimonials"
          tagIcon={Quote}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "David Park",              role: "Hedge Fund Manager",              company: "Digital Capital Partners",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/professional-headshot-of-a-satisfied-cry-1773023818421-93c1e6c4.png?_wi=2"
            },
            {
              id: "2",              name: "Elena Rossi",              role: "Crypto Entrepreneur",              company: "BlockChain Ventures",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/portrait-of-a-blockchain-developer-or-te-1773023818181-7057c911.png?_wi=2"
            },
            {
              id: "3",              name: "James Mitchell",              role: "Trading Analyst",              company: "Quantum Finance",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/professional-photo-of-a-financial-adviso-1773023819976-aecb2806.png?_wi=2"
            },
            {
              id: "4",              name: "Priya Sharma",              role: "Investment Director",              company: "Global Assets Fund",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/portrait-of-an-institutional-cryptocurre-1773023820329-48ad6076.png"
            }
          ]}
          kpiItems={[
            { value: "4.9/5", label: "Average Rating" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "10K+", label: "Success Stories" }
          ]}
          buttons={[
            { text: "Read More Reviews", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Partner with the platforms and protocols that power the crypto ecosystem"
          tag="Strategic Partners"
          tagIcon={Link}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[]}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/coinbase-logo-a-blue-geometric-square-wi-1773023818143-c46cb9b0.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/kraken-logo-featuring-the-distinctive-sq-1773023820102-b8714a48.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/polygon-logo-purple-geometric-symbol-rep-1773023817795-59485cc5.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/uniswap-logo-featuring-the-distinctive-p-1773023817712-089e6fa4.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/opensea-logo-representing-the-largest-nf-1773023818290-b9793b8a.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/chainlink-logo-blue-symbol-representing--1773023818210-ea8aeb9e.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/lido-logo-representing-the-liquid-stakin-1773023817945-56b2fa3d.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Agoc5tfwtwAOWUzRzITNvNgpHY/aave-logo-purple-symbol-representing-the-1773023818229-438f7160.png"
          ]}
          speed={40}
          showCard={true}
          buttons={[
            { text: "View Integrations", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about trading on CryptoVault"
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          showCard={true}
          faqs={[
            {
              id: "1",              title: "Is my cryptocurrency secure on CryptoVault?",              content: "Yes. We employ military-grade encryption, multi-signature wallets, and cold storage solutions. Our platform is audited by leading security firms and insured against theft and hacks."
            },
            {
              id: "2",              title: "What cryptocurrencies can I trade?",              content: "We support trading for 500+ cryptocurrencies including Bitcoin, Ethereum, Solana, and emerging altcoins. Check our full list of supported assets in the app."
            },
            {
              id: "3",              title: "What are the trading fees?",              content: "Free tier users pay 0.5% per trade. Pro members pay 0.1%, and Elite members enjoy 0.01% fees. We also offer reduced fees during market hours."
            },
            {
              id: "4",              title: "How do I withdraw my funds?",              content: "Withdrawals are instant to your connected wallet or bank account. Simply navigate to the withdrawal section, select your destination, and confirm. Most withdrawals process within 24 hours."
            },
            {
              id: "5",              title: "Does CryptoVault offer API access?",              content: "Yes. Pro and Elite members get full API access for building trading bots, automated strategies, and custom integrations. Documentation is available in our developer portal."
            },
            {
              id: "6",              title: "Is CryptoVault regulated?",              content: "CryptoVault is fully compliant with international financial regulations including KYC/AML requirements. We hold the appropriate licenses in all jurisdictions where we operate."
            }
          ]}
          buttons={[
            { text: "Contact Support", href: "#" }
          ]}
          buttonAnimation="slide-up"
          faqsAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="CryptoVault"
          columns={[
            {
              items: [
                { label: "Platform", href: "#" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "Security", href: "#about" }
              ]
            },
            {
              items: [
                { label: "Documentation", href: "#" },
                { label: "API Reference", href: "#" },
                { label: "Guides", href: "#" },
                { label: "Status", href: "#" }
              ]
            },
            {
              items: [
                { label: "About Us", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              items: [
                { label: "Twitter", href: "https://twitter.com/cryptovault" },
                { label: "Discord", href: "https://discord.gg/cryptovault" },
                { label: "GitHub", href: "https://github.com/cryptovault" },
                { label: "LinkedIn", href: "https://linkedin.com/company/cryptovault" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Contact", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
