import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism mx-4 mt-4 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-gradient-primary">FORESE</div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#events" className="hover:text-primary transition-colors">Events</a>
            <a href="#members" className="hover:text-primary transition-colors">Members</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-[1.3rem] font-semibold neon-glow hover:scale-105 transition-transform">
            Join Us
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Forese.JPG"
            alt="FORESE Club Members"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay with gradient */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 hero-glow"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="glassmorphism p-12 backdrop-blur-xl">
            <h1 className="text-gradient-primary font-display font-black text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight mb-6 uppercase mix-blend-screen">
              Forum of
            </h1>
            <h2 className="text-gradient-neon font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight mb-6 uppercase">
              Economic Studies
            </h2>
            <h3 className="text-gradient-primary font-display font-black text-4xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight mb-8 uppercase">
              by Engineers
            </h3>
            
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className="text-2xl md:text-4xl font-bold text-white">@</span>
              <span className="text-gradient-primary text-3xl md:text-5xl font-black uppercase tracking-wider">Forese</span>
            </div>

            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Empowering engineers to explore the intersection of technology and economics through research, collaboration, and innovation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-[1.3rem] font-semibold text-lg neon-glow hover:scale-105 transition-transform">
                Explore Research
              </button>
              <button className="bg-transparent text-white border-2 border-primary px-8 py-4 rounded-[1.3rem] font-semibold text-lg hover:bg-primary hover:text-primary-foreground transition-all">
                View Events
              </button>
              <button className="bg-gradient-to-r from-neon-accent to-neon-pink text-white px-8 py-4 rounded-[1.3rem] font-semibold text-lg neon-orange-glow hover:scale-105 transition-transform">
                Join Community
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-primary rounded-full animate-pulse neon-glow"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-neon-accent rounded-full animate-pulse neon-orange-glow"></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-neon-pink rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-5 h-5 bg-electric-blue rounded-full animate-pulse"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glassmorphism p-8 text-center">
              <div className="text-4xl md:text-6xl font-bold text-gradient-primary mb-4">150+</div>
              <div className="text-xl text-white/80">Active Members</div>
            </div>
            <div className="glassmorphism p-8 text-center">
              <div className="text-4xl md:text-6xl font-bold text-gradient-neon mb-4">25+</div>
              <div className="text-xl text-white/80">Research Papers</div>
            </div>
            <div className="glassmorphism p-8 text-center">
              <div className="text-4xl md:text-6xl font-bold text-gradient-primary mb-4">12+</div>
              <div className="text-xl text-white/80">Annual Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="glassmorphism p-12">
            <h2 className="text-4xl md:text-6xl font-bold text-gradient-primary mb-8 text-center">
              About FORESE
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xl text-white/90 leading-relaxed mb-6">
                  FORESE is a pioneering community where engineering minds converge to explore the dynamic relationship between technological innovation and economic principles. We bridge the gap between technical expertise and economic understanding.
                </p>
                <p className="text-xl text-white/90 leading-relaxed mb-6">
                  Our members collaborate on cutting-edge research, participate in industry discussions, and develop solutions that address real-world economic challenges through an engineering lens.
                </p>
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-[1.3rem] font-semibold neon-glow hover:scale-105 transition-transform">
                  Learn More
                </button>
              </div>
              <div className="relative">
                <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-neon-accent/20 rounded-[1.3rem] border border-primary/30"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">🔬</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-surface border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold text-gradient-primary mb-4">FORESE</div>
          <p className="text-white/70 mb-6">Forum of Economic Studies by Engineers</p>
          <div className="flex justify-center space-x-6 text-white/60">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
