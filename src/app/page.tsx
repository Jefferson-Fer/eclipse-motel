'use client';

import { useEffect, useState } from 'react';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState<{ [key: string]: boolean }>({});
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme ? savedTheme === 'dark' : prefersDark;

    setTimeout(() => {
      setIsDark(shouldBeDark);
    }, 0);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('theme', newDark ? 'dark' : 'light');

    if (newDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections((prev) => ({
            ...prev,
            [entry.target.id]: true,
          }));
        }
      });
    }, observerOptions);

    document.querySelectorAll('[data-observe]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const rooms = [
    {
      id: 1,
      name: 'Suíte Standard',
      description: 'Conforto e elegância em um espaço aconchegante',
      image: '/motel-room-luxury-elegant-bed.jpg',
      features: ['Cama Queen Size', 'Jacuzzi', 'Climatização Premium', 'WiFi de Alta Velocidade'],
      price: 'A partir de R$ 150',
      color: 'from-blue-500/20 to-transparent',
    },
    {
      id: 2,
      name: 'Suíte Deluxe',
      description: 'Luxo e sofisticação para momentos especiais',
      image: '/motel-deluxe-suite-premium-amenities.jpg',
      features: ['Cama King Size', 'Hidromassagem', 'Iluminação Customizável', 'Minibar Completo'],
      price: 'A partir de R$ 280',
      color: 'from-purple-500/20 to-transparent',
    },
    {
      id: 3,
      name: 'Suíte Master',
      description: 'O pico da luxúria e exclusividade',
      image: '/motel-master-suite-ultimate-luxury.jpg',
      features: ['Cama King Size + Sofá', 'Piscina Privada', 'Sauna', 'Sala de Estar'],
      price: 'A partir de R$ 450',
      color: 'from-amber-500/20 to-transparent',
    },
  ];

  const amenities = [
    { icon: Icons.wifi, label: 'WiFi Ultra Rápido', description: '5G de alta performance' },
    { icon: Icons.coffee, label: 'Bar Premium', description: 'Bebidas exclusivas' },
    { icon: Icons.tv, label: 'Smart TV 4K', description: 'Streaming ilimitado' },
    { icon: Icons.wind, label: 'Ar Condicionado', description: 'Temperatura perfeita' },
  ];

  const differentials = [
    {
      icon: Icons.lock,
      label: 'Privacidade Total',
      description: 'Acesso discreto e confidencialidade garantida',
    },
    {
      icon: Icons.sparkles,
      label: 'Estacionamento Coberto',
      description: 'Proteção completa para seu veículo',
    },
    { icon: Icons.clock, label: 'Check-in 24h', description: 'Flexibilidade total de horários' },
    {
      icon: Icons.shield,
      label: 'Segurança 24h',
      description: 'Monitoramento profissional contínuo',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 right-0 z-50 p-4 sm:p-6">
        <button
          onClick={toggleTheme}
          className="rounded-lg bg-secondary/80 p-2 backdrop-blur transition-colors duration-200 hover:bg-secondary"
          aria-label="Toggle theme"
          type="button"
        >
          {isDark ? (
            <Icons.sun className="h-5 w-5 text-accent" />
          ) : (
            <Icons.moon className="h-5 w-5 text-primary" />
          )}
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative flex h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-accent/10 via-background to-background" />

        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('/luxury-motel-eclipse-night.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />

        <div className="relative z-10 animate-fade-in-down px-4 text-center sm:px-6">
          <div className="mb-6 flex justify-center">
            <div className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text font-bold font-display text-5xl text-transparent sm:text-7xl">
              Eclipse
            </div>
          </div>
          <h1 className="mb-6 font-bold font-display text-4xl text-foreground leading-tight sm:text-6xl">
            Sua Fuga Perfeita
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground leading-relaxed sm:text-xl">
            Descubra um refúgio de elegância e conforto. Momentos inesquecíveis em um ambiente
            sofisticado e acolhedor.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-linear-to-r from-primary to-accent px-8 text-primary-foreground transition-all duration-300 hover:shadow-lg"
            >
              <a
                href="https://wa.me/5588996233737?text=Olá! Gostaria de fazer uma reserva no Eclipse Motel."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1"
              >
                <Icons.messageCircle className="mr-2 h-5 w-5" />
                Reservar Agora
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary bg-transparent px-8 text-primary hover:bg-primary/10 dark:hover:bg-primary/50"
              onClick={() => {
                document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explorar Quartos
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        data-observe
        className={`bg-card px-4 py-20 sm:px-6 lg:px-8 ${visibleSections['about'] ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-balance text-center font-bold font-display text-4xl text-foreground sm:text-5xl">
            Bem-vindo ao Luxo Discreto
          </h2>
          <p className="mb-12 text-center text-lg text-muted-foreground leading-relaxed">
            No Eclipse Motel, cada detalhe é pensado para proporcionar uma experiência incomparável.
            Combinamos elegância moderna com conforto absoluto, criando o cenário perfeito para
            momentos especiais.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={index}
                  className={`rounded-lg border border-border bg-background p-6 transition-all duration-300 hover:border-accent ${
                    visibleSections['about'] ? 'animate-scale-in' : 'opacity-0'
                  }`}
                  style={{
                    animationDelay: visibleSections['about'] ? `${index * 0.1}s` : '0s',
                  }}
                >
                  <Icon className="mb-4 h-8 w-8 text-accent" />
                  <h3 className="mb-2 font-display font-semibold text-foreground">
                    {amenity.label}
                  </h3>
                  <p className="text-muted-foreground text-sm">{amenity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section
        id="rooms"
        data-observe
        className={`bg-background px-4 py-20 sm:px-6 lg:px-8 ${visibleSections['rooms'] ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-balance text-center font-bold font-display text-4xl text-foreground sm:text-5xl">
            Nossas Suítes
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-muted-foreground leading-relaxed">
            Cada suíte é uma obra de arte, projetada para oferecer o máximo em conforto e
            privacidade.
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {rooms.map((room, index) => (
              <div
                key={room.id}
                className={`group ${visibleSections['rooms'] ? 'animate-scale-in' : 'opacity-0'}`}
                style={{
                  animationDelay: visibleSections['rooms'] ? `${index * 0.15}s` : '0s',
                }}
              >
                <Card className="flex h-full flex-col overflow-hidden border-border transition-all duration-300 hover:border-accent hover:shadow-lg">
                  <div className="relative h-64 overflow-hidden bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={room.image || '/placeholder.svg'}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-linear-to-t ${room.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 font-bold font-display text-2xl text-foreground">
                      {room.name}
                    </h3>
                    <p className="mb-6 text-muted-foreground">{room.description}</p>

                    <div className="mb-6 flex-1">
                      <p className="mb-3 font-semibold text-primary text-sm uppercase tracking-wide">
                        Amenidades
                      </p>
                      <ul className="space-y-2">
                        {room.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-foreground text-sm">
                            <Icons.star className="h-4 w-4 fill-accent text-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4 border-border border-t pt-4">
                      <p className="font-display font-semibold text-lg text-primary">
                        {room.price}
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/5588996233737?text=Olá! Gostaria de reservar a suíte ${room.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/90">
                        <Icons.messageCircle className="mr-2 h-4 w-4" />
                        Reservar via WhatsApp
                      </Button>
                    </a>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="why-choose"
        data-observe
        className={`bg-card px-4 py-20 sm:px-6 lg:px-8 ${visibleSections['why-choose'] ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-balance text-center font-bold font-display text-4xl text-foreground sm:text-5xl">
            Por que Escolher o Eclipse?
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-muted-foreground leading-relaxed">
            Somos mais que um motel. Somos seu refúgio perfeito com diferenciais incomparáveis.
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {differentials.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`flex gap-4 rounded-lg border border-border bg-background p-8 transition-all duration-300 hover:border-primary ${
                    visibleSections['why-choose'] ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{
                    animationDelay: visibleSections['why-choose'] ? `${index * 0.1}s` : '0s',
                  }}
                >
                  <div className="shrink-0">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-bold font-display text-foreground text-lg">
                      {item.label}
                    </h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        data-observe
        className={`relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 ${visibleSections['cta'] ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <div className="absolute inset-0 bg-linear-to-r from-primary/10 via-accent/5 to-primary/10" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-balance font-bold font-display text-4xl text-foreground sm:text-5xl">
            Pronto para seu Momento Especial?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            Entre em contato conosco agora e reserve sua experiência única no Eclipse Motel. Nossos
            atendentes estão prontos para ajudar você a criar momentos inesquecíveis.
          </p>

          <Button
            size="lg"
            className="bg-linear-to-r from-primary to-accent px-12 py-8 text-lg text-primary-foreground transition-all duration-300 hover:shadow-xl"
            asChild
          >
            <a
              href="https://wa.me/5588996233737?text=Olá! Gostaria de obter mais informações sobre o Eclipse Motel."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <Icons.messageCircle className="mr-3 h-6 w-6" />
              Fale Conosco no WhatsApp
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary px-4 py-12 text-primary-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-bold font-display text-2xl">Eclipse</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Sua fuga perfeita para momentos inesquecíveis.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Contato</h4>
              <p className="text-primary-foreground/80">
                📱 (88) 99623-3737
                <br />
                ✉️{' '}
                <a
                  href="mailto:reservas@eclipsemotel.com.br"
                  className="text-primary-foreground/80 hover:text-primary-foreground"
                >
                  reservas@eclipsemotel.com.br
                </a>
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Horário</h4>
              <p className="text-primary-foreground/80">
                Segunda a Domingo
                <br />
                24 Horas
              </p>
            </div>
          </div>

          <div className="border-primary-foreground/20 border-t pt-8">
            <p className="text-center text-primary-foreground/60 text-sm">
              © 2026 Eclipse Motel. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
