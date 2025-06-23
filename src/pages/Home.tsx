import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Heart, ArrowRight, Star, MessageCircle, Phone } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Home: React.FC = () => {
  const whatsappContacts = [
    { name: 'Stephanie', phone: '5561998762089', display: '(61) 99876-2089' },
    { name: 'Ivanildes', phone: '5561984624381', display: '(61) 98462-4381' },
    { name: 'Ladyvania', phone: '558393832746', display: '(83) 93832-2746' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Melhorado para mobile */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-8 md:pb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-secondary-500/10 to-primary-800/20"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <AnimatedSection animation="fade-in">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-primary-800 mb-6 leading-tight">
              Retiro União Jovem
              <span className="block text-secondary-600 text-xl sm:text-2xl lg:text-4xl font-normal mt-4">
                "Jovem, Qual teu alvo?" Fp 3;14
              </span>
            </h1>
          </AnimatedSection>
          
          <AnimatedSection animation="slide-up" delay={300}>
            <p className="text-base sm:text-lg lg:text-xl text-neutral-700 mb-8 max-w-2xl mx-auto leading-relaxed px-4">
              Bem-vindo ao retiro, uma experiência transformadora para jovens e adolescentes que desejam se aproximar de Deus, fortalecer sua espiritualidade e construir amizades que fazem a diferença.  
            <br />
              Oramos por sua vida, <strong>você</strong> é quem aguardavamos!
            </p>
          </AnimatedSection>

          <AnimatedSection animation="slide-up" delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 px-4">
              <Link
                to="/registro"
                className="group bg-primary-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2 w-full sm:w-auto justify-center"
              >
                <span>Inscreva-se Agora</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="text-center sm:text-left">
                <p className="text-primary-700 font-semibold">Vagas Limitadas</p>
                <p className="text-neutral-600 text-sm">Garanta já seu lugar</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Event Details - Melhorado para mobile */}
          <AnimatedSection animation="slide-up" delay={900}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto px-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-primary-100">
                <Calendar className="h-6 sm:h-8 w-6 sm:w-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-primary-800 mb-2 text-sm sm:text-base">Quando</h3>
                <p className="text-neutral-600 text-sm sm:text-base">25-27 de Julho</p>
                <p className="text-neutral-600 text-xs sm:text-sm">Sexta a Domingo</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-primary-100">
                <MapPin className="h-6 sm:h-8 w-6 sm:w-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-primary-800 mb-2 text-sm sm:text-base">Onde</h3>
                <p className="text-neutral-600 text-sm sm:text-base">Chácara Ebenézer</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-primary-100">
                <Users className="h-6 sm:h-8 w-6 sm:w-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-primary-800 mb-2 text-sm sm:text-base">Público</h3>
                <p className="text-neutral-600 text-sm sm:text-base">Jovens e Adolescentes</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-800 mb-4">
                O que te espera
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto px-4">
                Uma experiência completa de renovação espiritual com atividades cuidadosamente planejadas
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Heart,
                title: "Tempo com Deus",
                description: "Ministrações e momentos de adoração, devocionais em grupo e privado"
              },
              {
                icon: Users,
                title: "Laços de fé",
                description: "oportunidade de aprofundar conexões e fortalecer a comunhão"
              },
              {
                icon: Star,
                title: "Estudos Bíblicos",
                description: "Aprofundamento na Palavra com mensagens inspiradoras"
              },
              {
                icon: MapPin,
                title: "Natureza Exuberante",
                description: "Local cercado pela beleza da criação de Deus"
              },
              {
                icon: Calendar,
                title: "Programação Completa",
                description: "Atividades balanceadas entre espiritualidade e descanso"
              },
              {
                icon: Heart,
                title: "Cuidado Especial",
                description: "Atendimento às necessidades alimentares e especiais"
              }
            ].map((feature, index) => (
              <AnimatedSection 
                key={index} 
                animation="slide-up" 
                delay={index * 100}
              >
                <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg border border-primary-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <feature.icon className="h-10 sm:h-12 w-10 sm:w-12 text-primary-600 mb-4" />
                  <h3 className="text-lg sm:text-xl font-semibold text-primary-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-green-100">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <MessageCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-800 mb-4">
                Fale Conosco pelo WhatsApp
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Tire suas dúvidas ou obtenha mais informações diretamente com nossa equipe
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whatsappContacts.map((contact, index) => (
              <AnimatedSection key={contact.name} animation="slide-up" delay={index * 100}>
                <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Phone className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary-800 mb-1">
                      {contact.name}
                    </h3>
                    <p className="text-neutral-600 text-sm">{contact.display}</p>
                  </div>
                  
                  <a
                    href={`https://wa.me/${contact.phone}?text=Olá! Gostaria de saber mais informações sobre o Retiro União Jovem "Jovem, Qual teu alvo? Fp 3;14"`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center space-x-2 group"
                  >
                    <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span>Conversar no WhatsApp</span>
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={400}>
            <div className="text-center mt-8">
              <p className="text-neutral-600 text-sm">
                Equipe da UJAADPR e organização • Respondemos rapidamente!
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Pronto para esta jornada?
            </h2>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
              Não perca esta oportunidade única de renovação espiritual. 
              O processo de inscrição é simples e rápido.
            </p>
            <Link
              to="/registro"
              className="inline-flex items-center space-x-2 bg-white text-primary-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <span>Começar Inscrição</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;