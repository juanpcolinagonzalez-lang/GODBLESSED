import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu, X, Instagram, MessageCircle, Calendar, ShoppingBag,
  ChevronRight, ArrowRight, User, Star, ShieldCheck, Clock,
  LayoutDashboard, Settings as SettingsIcon, Package, Scissors, Users,
  Music, Upload, Loader2, Plus, Trash2, Edit2, Check, Send, Mail, MapPin, CreditCard
} from 'lucide-react';
import { Service, Product, Settings, Review, GiftCard } from './types';

// --- Icons ---

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.28-2.26.74-4.63 2.58-5.91 1.36-1.01 3.06-1.56 4.76-1.54V11.1c-1.13-.06-2.31.22-3.24.88-.93.65-1.54 1.73-1.6 2.87-.08 1.16.4 2.34 1.25 3.12.91.83 2.19 1.18 3.39 1.05 1.14-.11 2.19-.79 2.77-1.77.41-.68.56-1.48.55-2.27V.02z" />
  </svg>
);

const isVideo = (url: string) => {
  if (!url) return false;
  return url.match(/\.(mp4|webm|ogg|mov)$/i) || url.includes('mixkit.co') || url.includes('video');
};

const MediaPreview = ({ url, className }: { url: string, className?: string }) => {
  if (!url) return null;

  // TikTok Detection
  if (url.includes('tiktok.com')) {
    const videoId = url.split('/video/')[1]?.split('?')[0];
    if (videoId) {
      return (
        <div className={`${className} bg-black flex items-center justify-center overflow-hidden`}>
          <iframe
            src={`https://www.tiktok.com/embed/v2/${videoId}`}
            className="w-full h-full scale-[1.02]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }
  }

  // Instagram Detection
  if (url.includes('instagram.com')) {
    const shortcode = url.split('/p/')[1]?.split('/')[0] || url.split('/reels/')[1]?.split('/')[0] || url.split('/reel/')[1]?.split('/')[0];
    if (shortcode) {
      return (
        <div className={`${className} bg-white flex items-center justify-center overflow-hidden`}>
          <iframe
            src={`https://www.instagram.com/p/${shortcode}/embed`}
            className="w-full h-full scale-[1.02]"
            frameBorder="0"
            scrolling="no"
            allowTransparency
          />
        </div>
      );
    }
  }

  // Google Maps Detection
  if (url.includes('google.com/maps/embed')) {
    return (
      <div className={`${className} bg-brand-navy/5 flex items-center justify-center overflow-hidden`}>
        <iframe
          src={url}
          className="w-full h-full"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  if (isVideo(url)) {
    return <video src={url} className={className} muted loop playsInline autoPlay />;
  }
  return <img src={url} className={className} referrerPolicy="no-referrer" />;
};

// --- Components ---

const Navbar = ({ onAdminClick, settings }: { onAdminClick: () => void, settings: Settings | null }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'La Visión', href: '#vision' },
    { name: 'Servicios', href: '#services' },
    { name: 'Tienda', href: '#shop' },
    { name: 'Gift Cards', href: '#gift-cards' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-linen/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden lg:flex gap-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity">
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <h1 className="text-2xl font-serif tracking-tighter font-bold">ISGOD</h1>
          <p className="text-[8px] uppercase tracking-[0.4em] -mt-1 opacity-60">Blessed God Studio</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 border-r border-brand-navy/10 pr-6 mr-2">
            <a href={settings?.instagram} target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={settings?.tiktok} target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity">
              <TikTokIcon className="w-4 h-4" />
            </a>
            <a href={settings?.whatsapp} target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
          <button onClick={onAdminClick} className="hidden lg:block opacity-40 hover:opacity-100 transition-opacity">
            <LayoutDashboard className="w-5 h-5" />
          </button>
          <a href={settings?.booking_url || '#'} target="_blank" rel="noreferrer" className="bg-brand-navy text-brand-linen px-6 py-2.5 text-[10px] uppercase tracking-widest font-bold hover:bg-brand-purple transition-colors rounded-full">
            Reservar Turno
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-navy text-brand-linen z-[60] p-12 flex flex-col justify-between"
          >
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-8 right-8">
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col gap-8 mt-12">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif italic"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="flex gap-6 border-t border-white/10 pt-8">
              <a href={settings?.instagram} target="_blank" rel="noreferrer"><Instagram className="w-6 h-6" /></a>
              <a href={settings?.tiktok} target="_blank" rel="noreferrer"><TikTokIcon className="w-6 h-6" /></a>
              <a href={settings?.whatsapp} target="_blank" rel="noreferrer"><MessageCircle className="w-6 h-6" /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ settings }: { settings: Settings }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 w-full h-full">
        <MediaPreview
          url={settings.hero_video}
          className="w-full h-full object-cover scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center text-brand-linen px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.5em] mb-6 font-medium"
        >
          {settings.hero_subtitle}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-8xl font-serif italic mb-12 leading-tight"
        >
          {settings.hero_title}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <a href={settings.booking_url} target="_blank" rel="noreferrer" className="bg-brand-linen text-brand-navy px-10 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-white transition-all flex items-center gap-2 group">
            Reservar Turno <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#services" className="border border-white/30 backdrop-blur-sm text-brand-linen px-10 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-white/10 transition-all">
            Ver Servicios
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
        <div className="w-[1px] h-12 bg-white/50 animate-bounce" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-white">Deslizar</p>
      </div>
    </section>
  );
};

const Vision = ({ settings }: { settings: Settings }) => {
  return (
    <section id="vision" className="py-32 px-6 bg-brand-linen">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl bg-brand-navy/5">
            <MediaPreview
              url={settings.vision_image}
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-navy p-8 rounded-2xl text-brand-linen hidden md:flex flex-col justify-end">
            <p className="text-4xl font-serif italic mb-2">"Tú eres el centro de nuestra arte."</p>
            <p className="text-[10px] uppercase tracking-widest opacity-60">— El Sello Blessed</p>
          </div>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.4em] mb-8 text-brand-accent font-bold">La Visión</h3>
          <h2 className="text-5xl md:text-6xl font-serif mb-12 leading-tight">Más que un corte, <span className="italic">un compromiso</span></h2>
          <div className="space-y-6 text-lg text-brand-navy/80 leading-relaxed font-light">
            <p>
              En Blessed God Studio, entendemos que tu imagen es tu carta de presentación al mundo. Por eso, bajo la curaduría de Aldo Ismael Lera (ISGOD), hemos creado un espacio donde la técnica impecable se une a una atención humana y genuina.
            </p>
            <p>
              No buscamos clientes, buscamos relaciones de confianza. Cada detalle, desde la música hasta la precisión de la navaja, está pensado para que te sientas valorado, respetado y, sobre todo, en casa. Aquí, tú eres el protagonista.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 pt-12 border-t border-brand-navy/10">
            <div>
              <p className="text-3xl font-serif italic mb-1">15+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Años de Oficio</p>
            </div>
            <div>
              <p className="text-3xl font-serif italic mb-1">5k+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Clientes Blessed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = ({ services, settings }: { services: Service[], settings: Settings }) => {
  return (
    <section id="services" className="py-32 px-6 bg-brand-navy text-brand-linen overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h3 className="text-xs uppercase tracking-[0.4em] mb-6 text-white/40 font-bold">Rituales Signature</h3>
            <h2 className="text-5xl md:text-7xl font-serif italic leading-tight">La Experiencia Blessed</h2>
          </div>
          <a href={settings.booking_url} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-widest font-bold border-b border-white/30 pb-2 hover:border-white transition-all">
            Ver Todos los Servicios
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-linen group-hover:text-brand-navy transition-all">
                  <Scissors className="w-5 h-5" />
                </div>
                <p className="text-xl font-serif italic">${service.price}</p>
              </div>
              <h4 className="text-2xl font-serif mb-4">{service.name}</h4>
              <p className="text-sm text-white/60 mb-8 line-clamp-2 leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-60">
                  <Clock className="w-3 h-3" /> {service.duration}
                </div>
                <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Shop = ({ products }: { products: Product[] }) => {
  return (
    <section id="shop" className="py-32 px-6 bg-brand-linen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h3 className="text-xs uppercase tracking-[0.4em] mb-6 text-brand-accent font-bold">La Tienda</h3>
          <h2 className="text-5xl md:text-6xl font-serif italic">Esenciales Curados</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-brand-navy/5 mb-6 relative">
                <img
                  src={product.image || `https://images.pexels.com/photos/3059398/pexels-photo-3059398.jpeg?auto=compress&cs=tinysrgb&w=600`}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.featured && (
                  <div className="absolute top-4 left-4 bg-brand-navy text-brand-linen px-3 py-1 rounded-full text-[8px] uppercase tracking-widest font-bold">
                    Nuevo Drop
                  </div>
                )}
                <div className="absolute inset-0 bg-brand-navy/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                  <a
                    href={product.external_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-linen text-brand-navy py-4 rounded-full text-[10px] uppercase tracking-widest font-bold text-center shadow-xl"
                  >
                    Ver Producto
                  </a>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">{product.category}</p>
                  <h4 className="text-lg font-serif">{product.name}</h4>
                </div>
                <p className="font-serif italic">${product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="inline-flex gap-8 items-center p-2 bg-brand-navy/5 rounded-full px-8">
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">También disponible en:</p>
            <div className="flex gap-6 opacity-40 grayscale">
              <span className="text-xs font-bold">Tiendanube</span>
              <span className="text-xs font-bold">Mercado Libre</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch (e) {
      setStatus('error');
    }
  };

  return (
    <section className="py-32 px-6 bg-brand-purple text-brand-linen">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-xs uppercase tracking-[0.4em] mb-8 text-white/40 font-bold">The Insider</h3>
        <h2 className="text-5xl md:text-7xl font-serif italic mb-8">Únete al Círculo Exclusivo</h2>
        <p className="text-lg opacity-70 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Obtén acceso prioritario a reservas, drops exclusivos y consejos de estilo curados por Aldo Ismael Lera.
        </p>

        {status === 'success' ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-white/10 rounded-3xl border border-white/20">
            <p className="text-2xl font-serif italic">Bienvenido a la familia. Ya estás en la lista.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-8 py-4 text-sm focus:outline-none focus:bg-white/20 transition-all"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-brand-linen text-brand-navy px-10 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-white transition-all disabled:opacity-50"
            >
              {status === 'loading' ? 'Uniéndote...' : 'Acceder Ahora'}
            </button>
          </form>
        )}
        {status === 'error' && <p className="mt-4 text-red-300 text-xs">Algo salió mal. Por favor intenta de nuevo.</p>}
      </div>
    </section>
  );
};

const Footer = ({ settings, onAdminClick }: { settings: Settings, onAdminClick: () => void }) => {
  return (
    <footer className="bg-brand-navy text-brand-linen py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
        <div className="md:col-span-2">
          <h2 className="text-4xl font-serif italic mb-8">ISGOD</h2>
          <p className="max-w-sm opacity-50 text-sm leading-relaxed mb-12">
            Experiencia de grooming y estilo curada. Una fusión de cultura urbana y elegancia atemporal.
          </p>
          <div className="flex gap-6">
            <a href={settings.instagram} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">
              <Instagram className="w-6 h-6" />
            </a>
            <a href={settings.tiktok} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">
              <TikTokIcon className="w-6 h-6" />
            </a>
            <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 opacity-40">Navegación</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><a href="#vision" className="hover:opacity-50 transition-opacity">La Visión</a></li>
            <li><a href="#services" className="hover:opacity-50 transition-opacity">Servicios</a></li>
            <li><a href="#shop" className="hover:opacity-50 transition-opacity">La Tienda</a></li>
            <li><a href="#gift-cards" className="hover:opacity-50 transition-opacity">Gift Cards</a></li>
            <li><button onClick={onAdminClick} className="hover:opacity-50 transition-opacity text-brand-accent font-bold">Acceso Administrador</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 opacity-40">Contacto</h4>
          <ul className="space-y-4 text-sm font-light">
            <li>Ushuaia, Tierra del Fuego, Argentina</li>
            <li><a href={settings.whatsapp} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">Soporte WhatsApp</a></li>
            <li><a href={`mailto:hello@isgod.com`} className="hover:opacity-50 transition-opacity">hello@isgod.com</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[10px] uppercase tracking-[0.2em]">
        <p>© 2026 ISGOD | Blessed God Studio. Todos los derechos reservados.</p>
        <p>Un concepto de Aldo Ismael Lera</p>
      </div>
    </footer>
  );
};

const WhatsAppButton = ({ whatsapp }: { whatsapp: string }) => {
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
};

// --- Admin Panel ---

const AdminPanel = ({ onClose, services, products, reviews, giftCards, settings, onUpdate }: {
  onClose: () => void,
  services: Service[],
  products: Product[],
  reviews: Review[],
  giftCards: GiftCard[],
  settings: Settings,
  onUpdate: () => void
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'settings' | 'services' | 'products' | 'reviews' | 'gift-cards'>('settings');
  const [localSettings, setLocalSettings] = useState(settings);
  const [isUploading, setIsUploading] = useState<string | null>(null);
  const [newServiceImage, setNewServiceImage] = useState('');
  const [newProductImage, setNewProductImage] = useState('');
  const [newReviewImage, setNewReviewImage] = useState('');
  const [newGiftCardImage, setNewGiftCardImage] = useState('');
  const [deletingId, setDeletingId] = useState<{ type: 'service' | 'product' | 'review' | 'gift-card', id: number } | null>(null);
  const [editingItem, setEditingItem] = useState<{ type: string, id: number, data: any } | null>(null);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const processFile = async (file: File, key: string, callback?: (url: string) => void) => {
    setIsUploading(key);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.url) {
        if (callback) {
          callback(data.url);
        } else {
          setLocalSettings(prev => prev ? { ...prev, [key]: data.url } : null);
        }
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Error al subir el archivo');
    } finally {
      setIsUploading(null);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, key: string, callback?: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) processFile(file, key, callback);
  };

  const handleDrop = async (e: React.DragEvent, key: string, callback?: (url: string) => void) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file, key, callback);
  };

  const handlePaste = async (e: React.ClipboardEvent, key: string, callback?: (url: string) => void) => {
    const file = e.clipboardData.files?.[0];
    if (file) processFile(file, key, callback);
  };

  const handleSaveSettings = async () => {
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings: localSettings })
    });
    onUpdate();
    alert('Settings saved');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput })
      });
      if (res.ok) {
        setIsAuthenticated(true);
        setAuthError('');
      } else {
        setAuthError('Contraseña incorrecta');
      }
    } catch {
      setAuthError('Error de conexión');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-brand-linen flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[40px] shadow-2xl max-w-sm w-full relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-brand-navy/50 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
          <div className="text-center mb-8">
            <ShieldCheck className="w-12 h-12 mx-auto mb-4 text-brand-navy opacity-80" />
            <h2 className="text-3xl font-serif italic text-brand-navy">Acceso Restringido</h2>
            <p className="text-xs uppercase tracking-widest text-brand-navy/50 mt-2">Área de Administración</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                placeholder="Contraseña"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
                className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-brand-navy/30 text-center tracking-widest"
              />
              {authError && <p className="text-red-500 text-xs text-center mt-2">{authError}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-brand-navy text-brand-linen py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl hover:bg-brand-purple transition-all"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-brand-linen flex flex-col md:flex-row">
      <div className="w-full md:w-64 bg-brand-navy text-brand-linen p-6 md:p-8 flex flex-row md:flex-col justify-between items-center md:items-stretch overflow-x-auto shrink-0 md:h-full hide-scrollbar border-b md:border-b-0 border-white/10 relative z-10">
        <div className="flex md:flex-col items-center md:items-stretch gap-8 w-full">
          <div className="mb-0 md:mb-12 shrink-0">
            <h2 className="text-xl md:text-2xl font-serif italic">Admin</h2>
            <p className="text-[8px] uppercase tracking-widest opacity-50 hidden md:block">Blessed God Studio</p>
          </div>
          <div className="space-y-2">
            {[
              { id: 'settings', icon: SettingsIcon, label: 'Config' },
              { id: 'services', icon: Scissors, label: 'Servicios' },
              { id: 'products', icon: Package, label: 'Productos' },
              { id: 'reviews', icon: Star, label: 'Reseñas' },
              { id: 'gift-cards', icon: CreditCard, label: 'Regalos' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 md:gap-4 px-4 py-2 md:py-3 rounded-xl text-xs md:text-sm transition-all whitespace-nowrap shrink-0 md:w-full ${activeTab === tab.id ? 'bg-brand-linen text-brand-navy font-bold' : 'hover:bg-white/10'}`}
              >
                <tab.icon className="w-4 h-4 hidden sm:block" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <button onClick={onClose} className="hidden md:flex items-center gap-4 px-4 py-3 rounded-xl text-sm hover:bg-white/10 transition-all text-red-300">
          <X className="w-4 h-4" />
          Salir
        </button>
      </div>

      <div className="flex-1 p-6 md:p-12 overflow-y-auto relative bg-brand-linen h-full">
        <button onClick={onClose} className="md:hidden absolute top-6 right-6 z-20 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-brand-navy">
          <X className="w-5 h-5" />
        </button>
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4 pt-12 md:pt-0">
          <h3 className="text-3xl font-serif italic capitalize">{activeTab === 'settings' ? 'Configuración' : activeTab}</h3>
          <div className="flex gap-4">
            <button className="bg-brand-navy text-brand-linen px-6 py-2 rounded-full text-xs font-bold">Agregar Nuevo</button>
          </div>
        </header>

        {activeTab === 'settings' && (
          <div className="max-w-4xl space-y-12">
            {/* Secciones de Configuración */}
            <div className="space-y-12">
              {/* Sección: General & Hero */}
              <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                <h4 className="text-xl font-serif italic mb-8 border-b border-brand-navy/5 pb-4">General & Hero</h4>
                <div className="grid md:grid-cols-2 gap-8">
                  {['hero_title', 'hero_subtitle', 'hero_video', 'vision_image', 'studio_video', 'address', 'google_maps_embed'].map(key => (
                    <div key={key} className="space-y-2">
                      <div className="flex justify-between items-end">
                        <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">
                          {key === 'hero_title' ? 'Título Principal' :
                            key === 'hero_subtitle' ? 'Subtítulo' :
                              key === 'hero_video' ? 'Video de Fondo (Hero)' :
                                key === 'vision_image' ? 'Imagen Portada (Visión)' :
                                  key === 'studio_video' ? 'Video del Local (Studio)' :
                                    key === 'address' ? 'Dirección Física' :
                                      key === 'google_maps_embed' ? 'Link de Google Maps (Usa el link de "Insertar mapa")' : key}
                        </label>
                        <label className="cursor-pointer group">
                          <input
                            type="file"
                            className="hidden"
                            accept={key.includes('video') ? 'video/*' : 'image/*'}
                            onChange={(e) => handleFileUpload(e, key)}
                          />
                          <div className="flex items-center gap-1 text-[8px] uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100 transition-opacity">
                            {isUploading === key ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                            Subir Archivo
                          </div>
                        </label>
                      </div>
                      <input
                        type="text"
                        value={(localSettings as any)[key]}
                        onChange={(e) => setLocalSettings({ ...localSettings, [key]: e.target.value })}
                        placeholder="Pega un link o sube un archivo..."
                        className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none"
                      />
                      <div
                        className="mt-2 aspect-video rounded-lg overflow-hidden bg-brand-navy/5 border border-brand-navy/5 relative group"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, key)}
                      >
                        <MediaPreview url={(localSettings as any)[key]} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                          <p className="text-[10px] text-white uppercase tracking-widest font-bold">Arrastra o Pega aquí</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sección: Redes Sociales */}
              <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                <h4 className="text-xl font-serif italic mb-8 border-b border-brand-navy/5 pb-4">Redes Sociales & Contenido</h4>

                <div className="space-y-12">
                  {/* Subsección: Enlaces de Plataformas */}
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold mb-6 text-brand-accent">Enlaces de Contacto</p>
                    <div className="grid md:grid-cols-3 gap-6">
                      {['whatsapp', 'instagram', 'tiktok', 'booking_url'].map(key => (
                        <div key={key}>
                          <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50 mb-2">
                            {key === 'whatsapp' ? 'WhatsApp (Link)' :
                              key === 'instagram' ? 'Instagram (Link)' :
                                key === 'tiktok' ? 'TikTok (Link)' :
                                  key === 'booking_url' ? 'Reservas (Link)' : key}
                          </label>
                          <input
                            type="text"
                            value={(localSettings as any)[key]}
                            onChange={(e) => setLocalSettings({ ...localSettings, [key]: e.target.value })}
                            onPaste={(e) => handlePaste(e, key)}
                            className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Subsección: Contenido Multimedia */}
                  <div className="space-y-8">
                    <div className="max-w-xl">
                      <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50 mb-2">Frase de Creatividad (Tagline)</label>
                      <textarea
                        value={localSettings.social_tagline}
                        onChange={(e) => setLocalSettings({ ...localSettings, social_tagline: e.target.value })}
                        placeholder="Ej: Creatividad sin límites. Perfeccionamos cada detalle..."
                        className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none h-24"
                      />
                    </div>

                    <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
                      {['social_post_1', 'social_post_2', 'social_post_3', 'social_post_4', 'social_post_5', 'social_post_6'].map((key) => (
                        <div key={key} className="space-y-2">
                          <div className="flex justify-between items-end">
                            <label className="block text-[8px] uppercase tracking-widest font-bold opacity-50">Post {key.split('_')[2]}</label>
                            <label className="cursor-pointer group">
                              <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => handleFileUpload(e, key)} />
                              <div className="flex items-center gap-1 text-[8px] uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100 transition-opacity">
                                {isUploading === key ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                                Subir
                              </div>
                            </label>
                          </div>
                          <input
                            type="text"
                            value={(localSettings as any)[key]}
                            onChange={(e) => setLocalSettings({ ...localSettings, [key]: e.target.value })}
                            onPaste={(e) => handlePaste(e, key)}
                            placeholder="Link o subida"
                            className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-3 py-2 text-[10px] focus:outline-none"
                          />
                          <div
                            className="aspect-square rounded-lg overflow-hidden bg-brand-navy/5 relative group"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => handleDrop(e, key)}
                          >
                            <MediaPreview url={(localSettings as any)[key]} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                              <p className="text-[8px] text-white uppercase tracking-widest font-bold">Arrastra</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-8">
              <button
                onClick={handleSaveSettings}
                className="bg-brand-navy text-brand-linen px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold shadow-xl hover:bg-brand-purple transition-all"
              >
                Guardar Todos los Cambios
              </button>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="grid gap-8">
            <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
              <h4 className="text-xl font-serif italic mb-8 border-b border-brand-navy/5 pb-4">Agregar Nuevo Servicio</h4>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                await fetch('/api/services', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ ...data, price: parseFloat(data.price as string), image: newServiceImage })
                });
                onUpdate();
                setNewServiceImage('');
                (e.target as HTMLFormElement).reset();
              }} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <input name="name" placeholder="Nombre del Servicio" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <div className="grid grid-cols-2 gap-4">
                    <input name="duration" placeholder="Duración (ej. 45 min)" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                    <input name="price" type="number" placeholder="Precio" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  </div>
                  <input name="category" placeholder="Categoría" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <textarea name="description" placeholder="Descripción del servicio..." className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm h-32 focus:outline-none" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen del Servicio</label>
                    <label className="cursor-pointer group">
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'new_service', setNewServiceImage)} />
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                        {isUploading === 'new_service' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        Subir Foto
                      </div>
                    </label>
                  </div>
                  <div
                    className="aspect-video rounded-2xl overflow-hidden bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center relative group"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, 'new_service', setNewServiceImage)}
                  >
                    {newServiceImage ? (
                      <img src={newServiceImage} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center opacity-20">
                        <Scissors className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-[10px] uppercase tracking-widest">Arrastra o Pega aquí</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <p className="text-[10px] text-white uppercase tracking-widest font-bold">Soltar Imagen</p>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={newServiceImage}
                    onChange={(e) => setNewServiceImage(e.target.value)}
                    onPaste={(e) => handlePaste(e, 'new_service', setNewServiceImage)}
                    placeholder="O pega un link de imagen aquí..."
                    className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                  />
                  <button type="submit" className="w-full bg-brand-navy text-brand-linen py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-brand-purple transition-all mt-4">
                    Crear Servicio
                  </button>
                </div>
              </form>
            </div>

            <div className="grid gap-4">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Servicios Actuales</p>
              {services.map(s => (
                <div key={s.id} className="bg-white p-6 rounded-2xl border border-brand-navy/5 shadow-sm hover:shadow-md transition-shadow">
                  {editingItem?.type === 'service' && editingItem?.id === s.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input value={editingItem.data.name} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, name: e.target.value } })} placeholder="Nombre" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        <div className="grid grid-cols-2 gap-4">
                          <input value={editingItem.data.duration} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, duration: e.target.value } })} placeholder="Duración" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                          <input type="number" value={editingItem.data.price} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, price: e.target.value } })} placeholder="Precio" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        </div>
                        <input value={editingItem.data.category} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, category: e.target.value } })} placeholder="Categoría" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        <div className="space-y-2">
                          <div className="flex justify-between items-end">
                            <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen</label>
                            <label className="cursor-pointer group flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                              <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => handleFileUpload(e, `edit_service_${s.id}`, (url) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: url } }))} />
                              {isUploading === `edit_service_${s.id}` ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                              Subir
                            </label>
                          </div>
                          <input value={editingItem.data.image || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: e.target.value } })} placeholder="URL Imagen" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        </div>
                      </div>
                      <textarea value={editingItem.data.description || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, description: e.target.value } })} placeholder="Descripción" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none h-20" />
                      <div className="flex gap-3">
                        <button onClick={async () => {
                          await fetch(`/api/services/${s.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editingItem.data) });
                          setEditingItem(null);
                          onUpdate();
                        }} className="px-6 py-2 bg-brand-navy text-brand-linen text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-purple transition-colors">Guardar</button>
                        <button onClick={() => setEditingItem(null)} className="px-6 py-2 bg-brand-navy/5 text-brand-navy text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-navy/10 transition-colors">Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-brand-navy/5 overflow-hidden border border-brand-navy/10 shrink-0">
                          <img src={s.image || 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=100'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg italic">{s.name}</h4>
                          <p className="text-xs opacity-50 uppercase tracking-widest font-medium">{s.category} • {s.duration} • ${s.price}</p>
                          <p className="text-xs opacity-40 mt-1 line-clamp-1 max-w-md">{s.description}</p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto mt-4 sm:mt-0">
                        <button onClick={() => setEditingItem({ type: 'service', id: s.id, data: { ...s } })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-bold text-xs uppercase tracking-widest">
                          <Edit2 className="w-4 h-4" />
                          Editar
                        </button>
                        {deletingId?.type === 'service' && deletingId?.id === s.id ? (
                          <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button onClick={async () => { await fetch(`/api/services/${s.id}`, { method: 'DELETE' }); setDeletingId(null); onUpdate(); }} className="flex-1 px-4 py-3 bg-red-500 text-white text-[10px] uppercase tracking-widest font-bold rounded-xl">Confirmar</button>
                            <button onClick={() => setDeletingId(null)} className="flex-1 px-4 py-3 bg-brand-navy/5 text-[10px] uppercase tracking-widest font-bold rounded-xl">Cancelar</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeletingId({ type: 'service', id: s.id })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors font-bold text-xs uppercase tracking-widest">
                            <Trash2 className="w-4 h-4" />
                            <span className="sm:hidden">Borrar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="grid gap-8">
            <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
              <h4 className="text-xl font-serif italic mb-8 border-b border-brand-navy/5 pb-4">Agregar Nuevo Producto</h4>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                await fetch('/api/products', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ ...data, price: parseFloat(data.price as string), image: newProductImage })
                });
                onUpdate();
                setNewProductImage('');
                (e.target as HTMLFormElement).reset();
              }} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <input name="name" placeholder="Nombre del Producto" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <div className="grid grid-cols-2 gap-4">
                    <input name="price" type="number" placeholder="Precio" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                    <input name="category" placeholder="Categoría" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  </div>
                  <input name="external_link" placeholder="Link de Compra (Tiendanube/MercadoLibre)" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <textarea name="description" placeholder="Descripción del producto..." className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm h-32 focus:outline-none" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen del Producto</label>
                    <label className="cursor-pointer group">
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'new_product', setNewProductImage)} />
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                        {isUploading === 'new_product' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        Subir Foto
                      </div>
                    </label>
                  </div>
                  <div
                    className="aspect-video rounded-2xl overflow-hidden bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center relative group"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, 'new_product', setNewProductImage)}
                  >
                    {newProductImage ? (
                      <img src={newProductImage} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center opacity-20">
                        <ShoppingBag className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-[10px] uppercase tracking-widest">Arrastra o Pega aquí</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <p className="text-[10px] text-white uppercase tracking-widest font-bold">Soltar Imagen</p>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={newProductImage}
                    onChange={(e) => setNewProductImage(e.target.value)}
                    onPaste={(e) => handlePaste(e, 'new_product', setNewProductImage)}
                    placeholder="O pega un link de imagen aquí..."
                    className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                  />
                  <button type="submit" className="w-full bg-brand-navy text-brand-linen py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-brand-purple transition-all mt-4">
                    Crear Producto
                  </button>
                </div>
              </form>
            </div>

            <div className="grid gap-4">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Productos Actuales</p>
              {products.map(p => (
                <div key={p.id} className="bg-white p-6 rounded-2xl border border-brand-navy/5 shadow-sm hover:shadow-md transition-shadow">
                  {editingItem?.type === 'product' && editingItem?.id === p.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input value={editingItem.data.name} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, name: e.target.value } })} placeholder="Nombre" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        <div className="grid grid-cols-2 gap-4">
                          <input type="number" value={editingItem.data.price} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, price: e.target.value } })} placeholder="Precio" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                          <input value={editingItem.data.category} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, category: e.target.value } })} placeholder="Categoría" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        </div>
                        <input value={editingItem.data.external_link || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, external_link: e.target.value } })} placeholder="Link de Compra" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        <div className="space-y-2">
                          <div className="flex justify-between items-end">
                            <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen</label>
                            <label className="cursor-pointer group flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                              <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => handleFileUpload(e, `edit_product_${p.id}`, (url) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: url } }))} />
                              {isUploading === `edit_product_${p.id}` ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                              Subir
                            </label>
                          </div>
                          <input value={editingItem.data.image || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: e.target.value } })} placeholder="URL Imagen" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        </div>
                      </div>
                      <textarea value={editingItem.data.description || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, description: e.target.value } })} placeholder="Descripción" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none h-20" />
                      <div className="flex gap-3">
                        <button onClick={async () => {
                          await fetch(`/api/products/${p.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editingItem.data) });
                          setEditingItem(null);
                          onUpdate();
                        }} className="px-6 py-2 bg-brand-navy text-brand-linen text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-purple transition-colors">Guardar</button>
                        <button onClick={() => setEditingItem(null)} className="px-6 py-2 bg-brand-navy/5 text-brand-navy text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-navy/10 transition-colors">Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-brand-navy/5 overflow-hidden border border-brand-navy/10 shrink-0">
                          <img src={p.image || 'https://images.pexels.com/photos/3059398/pexels-photo-3059398.jpeg?auto=compress&cs=tinysrgb&w=100'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg italic">{p.name}</h4>
                          <p className="text-xs opacity-50 uppercase tracking-widest font-medium">{p.category} • ${p.price}</p>
                          <p className="text-xs opacity-40 mt-1 line-clamp-1 max-w-md">{p.description}</p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto mt-4 sm:mt-0">
                        <button onClick={() => setEditingItem({ type: 'product', id: p.id, data: { ...p } })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-bold text-xs uppercase tracking-widest">
                          <Edit2 className="w-4 h-4" />
                          Editar
                        </button>
                        {deletingId?.type === 'product' && deletingId?.id === p.id ? (
                          <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button onClick={async () => { await fetch(`/api/products/${p.id}`, { method: 'DELETE' }); setDeletingId(null); onUpdate(); }} className="flex-1 px-4 py-3 bg-red-500 text-white text-[10px] uppercase tracking-widest font-bold rounded-xl">Confirmar</button>
                            <button onClick={() => setDeletingId(null)} className="flex-1 px-4 py-3 bg-brand-navy/5 text-[10px] uppercase tracking-widest font-bold rounded-xl">Cancelar</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeletingId({ type: 'product', id: p.id })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors font-bold text-xs uppercase tracking-widest">
                            <Trash2 className="w-4 h-4" />
                            <span className="sm:hidden">Borrar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid gap-8">
            <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
              <h4 className="text-xl font-serif italic mb-8 border-b border-brand-navy/5 pb-4">Agregar Nueva Reseña</h4>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                await fetch('/api/reviews', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    ...data,
                    rating: parseInt(data.rating as string),
                    image: newReviewImage,
                    date: new Date().toLocaleDateString()
                  })
                });
                onUpdate();
                setNewReviewImage('');
                (e.target as HTMLFormElement).reset();
              }} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <input name="name" placeholder="Nombre del Cliente" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <select name="rating" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none">
                    <option value="5">5 Estrellas</option>
                    <option value="4">4 Estrellas</option>
                    <option value="3">3 Estrellas</option>
                    <option value="2">2 Estrellas</option>
                    <option value="1">1 Estrella</option>
                  </select>
                  <textarea name="comment" placeholder="Comentario del cliente..." required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm h-32 focus:outline-none" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Foto del Cliente (Opcional)</label>
                    <label className="cursor-pointer group">
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'new_review', setNewReviewImage)} />
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                        {isUploading === 'new_review' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        Subir Foto
                      </div>
                    </label>
                  </div>
                  <div
                    className="aspect-square w-32 rounded-full overflow-hidden bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center relative group mx-auto"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, 'new_review', setNewReviewImage)}
                  >
                    {newReviewImage ? (
                      <img src={newReviewImage} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center opacity-20">
                        <User className="w-8 h-8 mx-auto mb-1" />
                        <p className="text-[8px] uppercase tracking-widest">Soltar</p>
                      </div>
                    )}
                  </div>
                  <input
                    type="text"
                    value={newReviewImage}
                    onChange={(e) => setNewReviewImage(e.target.value)}
                    onPaste={(e) => handlePaste(e, 'new_review', setNewReviewImage)}
                    placeholder="O pega link de foto..."
                    className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                  />
                  <button type="submit" className="w-full bg-brand-navy text-brand-linen py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-brand-purple transition-all mt-4">
                    Publicar Reseña
                  </button>
                </div>
              </form>
            </div>

            <div className="grid gap-4">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Reseñas Actuales</p>
              {reviews.map(r => (
                <div key={r.id} className="bg-white p-6 rounded-2xl border border-brand-navy/5 shadow-sm hover:shadow-md transition-shadow">
                  {editingItem?.type === 'review' && editingItem?.id === r.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input value={editingItem.data.name} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, name: e.target.value } })} placeholder="Nombre" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        <select value={editingItem.data.rating} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, rating: parseInt(e.target.value) } })} className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none">
                          <option value="5">5 Estrellas</option><option value="4">4 Estrellas</option><option value="3">3 Estrellas</option><option value="2">2 Estrellas</option><option value="1">1 Estrella</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen (Opcional)</label>
                          <label className="cursor-pointer group flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                            <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => handleFileUpload(e, `edit_review_${r.id}`, (url) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: url } }))} />
                            {isUploading === `edit_review_${r.id}` ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                            Subir
                          </label>
                        </div>
                        <input value={editingItem.data.image || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: e.target.value } })} placeholder="URL Imagen" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                      </div>
                      <textarea value={editingItem.data.comment || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, comment: e.target.value } })} placeholder="Comentario" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none h-20" />
                      <div className="flex gap-3">
                        <button onClick={async () => {
                          await fetch(`/api/reviews/${r.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editingItem.data) });
                          setEditingItem(null);
                          onUpdate();
                        }} className="px-6 py-2 bg-brand-navy text-brand-linen text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-purple transition-colors">Guardar</button>
                        <button onClick={() => setEditingItem(null)} className="px-6 py-2 bg-brand-navy/5 text-brand-navy text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-navy/10 transition-colors">Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                        <div className="w-12 h-12 rounded-full bg-brand-navy/5 overflow-hidden border border-brand-navy/10 shrink-0">
                          {r.image ? (<img src={r.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />) : (<div className="w-full h-full flex items-center justify-center text-brand-navy/20"><User className="w-6 h-6" /></div>)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg italic">{r.name}</h4>
                          <div className="flex gap-0.5 text-brand-accent mb-1">{[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}</div>
                          <p className="text-xs opacity-40 line-clamp-1 max-w-md">"{r.comment}"</p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto mt-4 sm:mt-0">
                        <button onClick={() => setEditingItem({ type: 'review', id: r.id, data: { ...r } })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-bold text-xs uppercase tracking-widest">
                          <Edit2 className="w-4 h-4" />
                          Editar
                        </button>
                        {deletingId?.type === 'review' && deletingId?.id === r.id ? (
                          <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button onClick={async () => { await fetch(`/api/reviews/${r.id}`, { method: 'DELETE' }); setDeletingId(null); onUpdate(); }} className="flex-1 px-4 py-3 bg-red-500 text-white text-[10px] uppercase tracking-widest font-bold rounded-xl">Confirmar</button>
                            <button onClick={() => setDeletingId(null)} className="flex-1 px-4 py-3 bg-brand-navy/5 text-[10px] uppercase tracking-widest font-bold rounded-xl">Cancelar</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeletingId({ type: 'review', id: r.id })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors font-bold text-xs uppercase tracking-widest">
                            <Trash2 className="w-4 h-4" />
                            <span className="sm:hidden">Borrar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gift-cards' && (
          <div className="grid gap-8">
            <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
              <h4 className="text-xl font-serif italic mb-8 border-b border-brand-navy/5 pb-4">Agregar Nueva Gift Card</h4>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                await fetch('/api/gift-cards', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ ...data, value: parseFloat(data.value as string), image: newGiftCardImage })
                });
                onUpdate();
                setNewGiftCardImage('');
                (e.target as HTMLFormElement).reset();
              }} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <input name="name" placeholder="Nombre de la Tarjeta" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <input name="value" type="number" placeholder="Valor/Precio" required className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <textarea name="description" placeholder="Descripción de la experiencia..." className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm h-32 focus:outline-none" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen de la Tarjeta</label>
                    <label className="cursor-pointer group">
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'new_gift_card', setNewGiftCardImage)} />
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                        {isUploading === 'new_gift_card' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        Subir Foto
                      </div>
                    </label>
                  </div>
                  <div
                    className="aspect-[1.6/1] rounded-2xl overflow-hidden bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center relative group"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, 'new_gift_card', setNewGiftCardImage)}
                  >
                    {newGiftCardImage ? (
                      <img src={newGiftCardImage} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center opacity-20">
                        <CreditCard className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-[10px] uppercase tracking-widest">Arrastra o Pega aquí</p>
                      </div>
                    )}
                  </div>
                  <input
                    type="text"
                    value={newGiftCardImage}
                    onChange={(e) => setNewGiftCardImage(e.target.value)}
                    onPaste={(e) => handlePaste(e, 'new_gift_card', setNewGiftCardImage)}
                    placeholder="O pega link de foto..."
                    className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                  />
                  <button type="submit" className="w-full bg-brand-navy text-brand-linen py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-brand-purple transition-all mt-4">
                    Crear Gift Card
                  </button>
                </div>
              </form>
            </div>

            <div className="grid gap-4">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Gift Cards Actuales</p>
              {giftCards.map(gc => (
                <div key={gc.id} className="bg-white p-6 rounded-2xl border border-brand-navy/5 shadow-sm hover:shadow-md transition-shadow">
                  {editingItem?.type === 'gift-card' && editingItem?.id === gc.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input value={editingItem.data.name} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, name: e.target.value } })} placeholder="Nombre" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                        <input type="number" value={editingItem.data.value} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, value: e.target.value } })} placeholder="Valor" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                      </div>
                      <textarea value={editingItem.data.description || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, description: e.target.value } })} placeholder="Descripción" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none h-20" />
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <label className="block text-[10px] uppercase tracking-widest font-bold opacity-50">Imagen</label>
                          <label className="cursor-pointer group flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-accent group-hover:opacity-70 transition-opacity">
                            <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => handleFileUpload(e, `edit_giftcard_${gc.id}`, (url) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: url } }))} />
                            {isUploading === `edit_giftcard_${gc.id}` ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                            Subir
                          </label>
                        </div>
                        <input value={editingItem.data.image || ''} onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, image: e.target.value } })} placeholder="URL Imagen" className="w-full bg-brand-linen/30 border border-brand-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                      </div>
                      <div className="flex gap-3">
                        <button onClick={async () => {
                          await fetch(`/api/gift-cards/${gc.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editingItem.data) });
                          setEditingItem(null);
                          onUpdate();
                        }} className="px-6 py-2 bg-brand-navy text-brand-linen text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-purple transition-colors">Guardar</button>
                        <button onClick={() => setEditingItem(null)} className="px-6 py-2 bg-brand-navy/5 text-brand-navy text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-brand-navy/10 transition-colors">Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                        <div className="w-20 h-14 sm:w-24 sm:h-16 rounded-xl bg-brand-navy/5 overflow-hidden border border-brand-navy/10 shrink-0">
                          <img src={gc.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg italic">{gc.name}</h4>
                          <p className="text-xs opacity-50 uppercase tracking-widest font-medium">${gc.value}</p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto mt-4 sm:mt-0">
                        <button onClick={() => setEditingItem({ type: 'gift-card', id: gc.id, data: { ...gc } })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-bold text-xs uppercase tracking-widest">
                          <Edit2 className="w-4 h-4" />
                          Editar
                        </button>
                        {deletingId?.type === 'gift-card' && deletingId?.id === gc.id ? (
                          <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button onClick={async () => { await fetch(`/api/gift-cards/${gc.id}`, { method: 'DELETE' }); setDeletingId(null); onUpdate(); }} className="flex-1 px-4 py-3 bg-red-500 text-white text-[10px] uppercase tracking-widest font-bold rounded-xl">Confirmar</button>
                            <button onClick={() => setDeletingId(null)} className="flex-1 px-4 py-3 bg-brand-navy/5 text-[10px] uppercase tracking-widest font-bold rounded-xl">Cancelar</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeletingId({ type: 'gift-card', id: gc.id })} className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors font-bold text-xs uppercase tracking-widest">
                            <Trash2 className="w-4 h-4" />
                            <span className="sm:hidden">Borrar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const GiftCards = ({ cards }: { cards: GiftCard[] }) => {
  if (cards.length === 0) return null;

  return (
    <section id="gift-cards" className="py-32 px-6 bg-brand-navy text-brand-linen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h3 className="text-xs uppercase tracking-[0.4em] mb-6 text-white/40 font-bold">Regala Blessed</h3>
          <h2 className="text-5xl md:text-6xl font-serif italic">Gift Cards Exclusivas</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div key={card.id} className="group relative aspect-[1.6/1] overflow-hidden rounded-3xl border border-white/10">
              <img src={card.image} alt={card.name} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div>
                  <h4 className="text-2xl font-serif italic">{card.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Experiencia de Regalo</p>
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-2xl font-serif">${card.value}</p>
                  <button className="bg-brand-linen text-brand-navy px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold">Comprar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({ reviews }: { reviews: Review[] }) => {
  if (reviews.length === 0) return null;

  // Duplicate reviews for infinite loop
  const duplicatedReviews = [...reviews, ...reviews, ...reviews, ...reviews];

  return (
    <section className="py-32 bg-brand-linen overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <h3 className="text-xs uppercase tracking-[0.4em] mb-6 text-brand-accent font-bold">Reseñas</h3>
          <h2 className="text-5xl md:text-6xl font-serif italic">Lo que dicen de nosotros</h2>
        </div>
      </div>

      <div className="relative flex">
        <motion.div
          className="flex gap-8 px-4"
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          style={{ width: "fit-content" }}
        >
          {duplicatedReviews.map((review, i) => (
            <div
              key={i}
              className="w-[300px] md:w-[450px] bg-white p-10 md:p-12 rounded-[40px] border border-brand-navy/5 shadow-xl shadow-brand-navy/5 shrink-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${starIdx < review.rating ? 'fill-brand-accent text-brand-accent' : 'text-brand-navy/10'}`}
                    />
                  ))}
                </div>
                <p className="text-lg md:text-xl font-light italic mb-10 leading-relaxed text-brand-navy/80">
                  "{review.comment}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                {review.image && (
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-brand-navy/10"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-navy">— {review.name}</p>
                  <p className="text-[8px] uppercase tracking-widest opacity-40 mt-1">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const SocialFeed = ({ settings }: { settings: Settings }) => {
  const posts = [
    settings.social_post_1,
    settings.social_post_2,
    settings.social_post_3,
    settings.social_post_4,
    settings.social_post_5,
    settings.social_post_6,
  ].filter(Boolean);

  // Duplicate posts for infinite loop
  const duplicatedPosts = [...posts, ...posts, ...posts, ...posts];

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h3 className="text-xs uppercase tracking-[0.4em] mb-4 text-brand-accent font-bold">Social & Creatividad</h3>
            <h2 className="text-4xl md:text-5xl font-serif italic mb-6">@ismael.lera</h2>
            <p className="text-xl text-brand-navy/60 font-light italic leading-relaxed">
              "{settings.social_tagline || 'Creatividad sin límites. Perfeccionamos cada detalle para superar tus expectativas.'}"
            </p>
          </div>
          <a href={settings.instagram} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-widest font-bold border-b border-brand-navy/20 pb-2 hover:opacity-50 transition-opacity">Seguir en Instagram</a>
        </div>
      </div>

      {/* Infinite Auto-Scrolling Carousel */}
      <div className="relative flex">
        <motion.div
          className="flex gap-6 px-3"
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
          style={{ width: "fit-content" }}
        >
          {duplicatedPosts.map((post, i) => (
            <div
              key={i}
              className="w-[280px] md:w-[400px] aspect-square overflow-hidden rounded-[32px] bg-brand-navy/5 shadow-2xl shadow-brand-navy/5 shrink-0"
            >
              <MediaPreview url={post} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 flex items-center gap-4 opacity-10">
        <div className="h-[1px] flex-1 bg-brand-navy"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-brand-navy"></div>
        <div className="h-[1px] flex-1 bg-brand-navy"></div>
      </div>
    </section>
  );
};

const StudioVideo = ({ settings }: { settings: Settings }) => {
  return (
    <section className="py-32 px-6 bg-brand-linen/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <MediaPreview url={settings.studio_video} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold mb-2 opacity-80">El Espacio</p>
                <h4 className="text-2xl font-serif italic">Blessed God Studio</h4>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-xs uppercase tracking-[0.4em] mb-8 text-brand-accent font-bold">Nuestro Refugio</h3>
            <h2 className="text-5xl md:text-6xl font-serif mb-12 leading-tight">Un espacio diseñado para tu <span className="italic text-brand-accent">bienestar</span></h2>
            <p className="text-lg text-brand-navy/70 font-light leading-relaxed mb-12">
              Ubicado en el corazón de la ciudad, nuestro estudio combina la estética clásica con el confort moderno. Cada rincón ha sido pensado para que tu visita sea un momento de desconexión total.
              <br /><br />
              Desde la selección musical hasta el aroma del café, todo en Blessed está curado para ofrecerte una experiencia sensorial única.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-brand-navy/5 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-brand-linen flex items-center justify-center shrink-0">
                  <Music className="w-5 h-5 text-brand-accent" />
                </div>
                <p className="text-sm font-medium opacity-70">Ambiente sonoro curado semanalmente.</p>
              </div>
              <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-brand-navy/5 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-brand-linen flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-accent" />
                </div>
                <p className="text-sm font-medium opacity-70">Puntualidad y respeto por tu tiempo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LocationSection = ({ settings }: { settings: Settings }) => {
  return (
    <section id="location" className="py-32 px-6 bg-brand-linen/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h3 className="text-xs uppercase tracking-[0.4em] mb-8 text-brand-accent font-bold">Ubicación</h3>
            <h2 className="text-5xl md:text-6xl font-serif mb-12 leading-tight">Visítanos en nuestro <span className="italic text-brand-accent">estudio</span></h2>

            <div className="space-y-12">
              <div className="flex items-start gap-8">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-brand-navy/5">
                  <MapPin className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-serif italic mb-2">Dirección</h4>
                  <p className="text-lg text-brand-navy/60 font-light leading-relaxed">
                    {settings.address || 'Av. San Martín 123, Ushuaia, Tierra del Fuego'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-8">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-brand-navy/5">
                  <Clock className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xl font-serif italic mb-2">Horarios</h4>
                  <p className="text-lg text-brand-navy/60 font-light leading-relaxed">
                    Martes a Sábado: 10:00 - 20:00<br />
                    Lunes y Domingo: Cerrado
                  </p>
                </div>
              </div>

              <a
                href={settings.google_maps_embed || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address || 'Blessed God Studio Ushuaia')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-4 px-10 py-5 bg-brand-navy text-white rounded-full text-xs uppercase tracking-widest font-bold hover:bg-brand-accent transition-all duration-500 group"
              >
                Cómo llegar
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-video rounded-[40px] overflow-hidden shadow-2xl border-8 border-white bg-brand-navy/5">
            <iframe
              src={settings.google_maps_embed?.includes('embed') ? settings.google_maps_embed : `https://www.google.com/maps?q=${encodeURIComponent(settings.address || 'Blessed God Studio Ushuaia')}&output=embed`}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [giftCards, setGiftCards] = useState<GiftCard[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);

  const fetchData = async () => {
    const [srvRes, prdRes, setRes, revRes, giftRes] = await Promise.all([
      fetch('/api/services'),
      fetch('/api/products'),
      fetch('/api/settings'),
      fetch('/api/reviews'),
      fetch('/api/gift-cards')
    ]);
    setServices(await srvRes.json());
    setProducts(await prdRes.json());
    setSettings(await setRes.json());
    setReviews(await revRes.json());
    setGiftCards(await giftRes.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!settings) return <div className="h-screen w-full flex items-center justify-center bg-brand-linen font-serif italic text-2xl">Cargando la experiencia...</div>;

  return (
    <div className="relative">
      <Navbar onAdminClick={() => setIsAdminOpen(true)} settings={settings} />

      <main>
        <Hero settings={settings} />
        <Vision settings={settings} />
        <SocialFeed settings={settings} />

        {/* New Section: Blessed Commitment */}
        <section className="py-32 px-6 bg-white border-y border-brand-navy/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-16">
              <div className="lg:col-span-2">
                <h3 className="text-xs uppercase tracking-[0.4em] mb-8 text-brand-accent font-bold">Nuestro Compromiso</h3>
                <h2 className="text-5xl md:text-6xl font-serif mb-12 leading-tight">Tú eres el <span className="italic">protagonista</span> de la experiencia</h2>
                <p className="text-xl text-brand-navy/70 font-light leading-relaxed mb-8">
                  En Blessed God Studio, no eres un cliente más. Eres parte de una comunidad que valora el detalle, la autenticidad y el tiempo personal. Cada sesión es un ritual diseñado exclusivamente para ti, donde tu confianza es nuestro mayor logro.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-linen flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-brand-accent" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg mb-2">Atención Personalizada</h4>
                      <p className="text-sm opacity-60">Escuchamos tu visión antes de tocar la primera herramienta.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-linen flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-brand-accent" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg mb-2">Calidad Sin Humo</h4>
                      <p className="text-sm opacity-60">Resultados reales, técnicas probadas y productos de primer nivel.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-brand-navy text-brand-linen p-12 rounded-3xl flex flex-col justify-between">
                <div>
                  <h4 className="text-2xl font-serif italic mb-6">"Buscamos que al salir, no solo te veas mejor, sino que te sientas renovado."</h4>
                  <p className="text-xs uppercase tracking-widest opacity-40">— El Sello Blessed</p>
                </div>
                <div className="pt-12 border-t border-white/10">
                  <p className="text-sm font-light opacity-70 italic">Únete a los más de 5,000 clientes que confían en nuestra firma.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <StudioVideo settings={settings} />

        <Services services={services} settings={settings} />
        <Testimonials reviews={reviews} />
        <Shop products={products} />
        <GiftCards cards={giftCards} />
        <Newsletter />
        <LocationSection settings={settings} />
      </main>

      <Footer settings={settings} onAdminClick={() => setIsAdminOpen(true)} />
      <WhatsAppButton whatsapp={settings.whatsapp} />

      <AnimatePresence>
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AdminPanel
              onClose={() => setIsAdminOpen(false)}
              services={services}
              products={products}
              reviews={reviews}
              giftCards={giftCards}
              settings={settings}
              onUpdate={fetchData}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
