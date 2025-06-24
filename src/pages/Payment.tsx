import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QrCode, ExternalLink, CheckCircle, Clock, Copy, Check } from 'lucide-react';
import { useRegistration } from '../context/RegistrationContext';
import QRCodeCanvas from '../components/QRCodeCanvas';

const Payment: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getRegistration } = useRegistration();
  const [registration, setRegistration] = useState(getRegistration(id!));
  const [showQRCode, setShowQRCode] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const paymentAmount = registration?.churchInfo.isMember ? 100 : 100;
  const pixcode = "ivanildespereiravieira90@gmail.com"
  const pixKey = "00020126580014br.gov.bcb.pix0136987d6586-73e2-43d9-a1ae-2c0e351af8f55204000053039865802BR5924Ivanildes Pereira Vieira6008Brasilia62240520daqr24996156507009946304F44A";
  const paymentLink = "00020126580014br.gov.bcb.pix0136987d6586-73e2-43d9-a1ae-2c0e351af8f55204000053039865802BR5924Ivanildes Pereira Vieira6008Brasilia62240520daqr24996156507009946304F44A";

  const copyToClipboard = (text: string, item: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedItem(item);
      setTimeout(() => setCopiedItem(null), 2000);
    });
  };

  if (!registration) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-800 mb-4">Inscrição não encontrada</h1>
          <Link to="/registro" className="text-primary-600 hover:underline">
            Fazer nova inscrição
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <CheckCircle className="h-6 sm:h-8 w-6 sm:w-8 text-green-500" />
            <h1 className="text-2xl sm:text-3xl font-bold text-primary-800">Inscrição Confirmada!</h1>
          </div>
          <p className="text-neutral-600 px-4">
            Parabéns, {registration.personalInfo.fullName}! Sua inscrição foi registrada com sucesso.
          </p>
        </div>

        {/* Registration Summary */}
        <div className="bg-white rounded-xl shadow-lg border border-primary-100 p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-bold text-primary-800 mb-4">Resumo da Inscrição</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-sm">
            <div>
              <p className="text-neutral-600">Participante</p>
              <p className="font-medium text-neutral-800 break-words">{registration.personalInfo.fullName}</p>
            </div>
            <div>
              <p className="text-neutral-600">E-mail</p>
              <p className="font-medium text-neutral-800 break-words">{registration.personalInfo.email}</p>
            </div>
            <div>
              <p className="text-neutral-600">Telefone</p>
              <p className="font-medium text-neutral-800">{registration.personalInfo.phone}</p>
            </div>
            <div>
              <p className="text-neutral-600">Idade</p>
              <p className="font-medium text-neutral-800">{registration.personalInfo.age} anos</p>
            </div>
            <div>
              <p className="text-neutral-600">Status</p>
              <p className="font-medium text-neutral-800">
                {registration.churchInfo.isMember ? 'Membro' : 'Visitante'}
              </p>
            </div>
            <div>
              <p className="text-neutral-600">Contato de Emergência</p>
              <p className="font-medium text-neutral-800 break-words">
                {registration.emergencyContact.name} - {registration.emergencyContact.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Section */}
        <div className="bg-white rounded-xl shadow-lg border border-primary-100 overflow-hidden">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 sm:p-6">
            <div className="flex items-center space-x-3">
              <QrCode className="h-6 sm:h-8 w-6 sm:w-8" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">Finalizar Pagamento</h2>
                <p className="text-primary-100 text-sm sm:text-base">Escolha sua forma de pagamento</p>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            {/* Amount */}
            <div className="text-center mb-6 sm:mb-8 p-4 sm:p-6 bg-secondary-50 rounded-lg border border-secondary-200">
              <p className="text-sm text-secondary-700 mb-2">Valor da Inscrição</p>
              <p className="text-3xl sm:text-4xl font-bold text-secondary-800">
                R$ {paymentAmount.toFixed(2).replace('.', ',')}
              </p>
              <p className="text-xs sm:text-sm text-secondary-600 mt-2">
                {registration.churchInfo.isMember 
                  ? 'Valor especial para membros'
                  : 'Valor para visitantes'
                }
              </p>
            </div>

            {/* Payment Options */}
            <div className="space-y-4 sm:space-y-6">
              {/* PIX Payment */}
              <div className="border border-primary-200 rounded-lg p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <QrCode className="h-5 sm:h-6 w-5 sm:w-6 text-primary-600" />
                  <h3 className="text-base sm:text-lg font-semibold text-neutral-800">Pagamento via PIX</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                    Recomendado
                  </span>
                </div>

                {!showQRCode ? (
                  <button
                    onClick={() => setShowQRCode(true)}
                    className="bg-primary-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2 text-sm sm:text-base"
                  >
                    <QrCode className="h-4 sm:h-5 w-4 sm:w-5" />
                    <span>Gerar QR Code PIX</span>
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                      <div className="bg-white p-3 sm:p-4 rounded-lg border">
                        <QRCodeCanvas value={pixKey} size={150} />
                      </div>
                      <div className="flex-1 space-y-3 w-full">
                        <div>
                          <p className="text-sm text-neutral-600 mb-1">Chave PIX:</p>
                          <div className="flex items-center space-x-2">
                            <code className="bg-neutral-100 px-2 sm:px-3 py-2 rounded text-xs sm:text-sm font-mono flex-1 break-all">
                              {pixcode}
                            </code>
                            <button
                              onClick={() => copyToClipboard(pixKey, 'pix')}
                              className="p-2 text-neutral-500 hover:text-primary-600 transition-colors flex-shrink-0"
                              title="Copiar chave PIX"
                            >
                              {copiedItem === 'pix' ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-neutral-600">Valor:</p>
                          <p className="font-semibold text-base sm:text-lg">R$ {paymentAmount.toFixed(2).replace('.', ',')}</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-500 text-center">
                      Escaneie o QR Code ou copie a chave PIX para realizar o pagamento
                    </p>
                  </div>
                )}
              </div>

              {/* Payment Link - CORRIGIDO: Apenas botão de copiar */}
              <div className="border border-primary-200 rounded-lg p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Copy className="h-5 sm:h-6 w-5 sm:w-6 text-primary-600" />
                  <h3 className="text-base sm:text-lg font-semibold text-neutral-800">Link de Pagamento</h3>
                </div>
                
                <div className="space-y-4">
                  <p className="text-sm text-neutral-600">
                    Copie nosso link seguro de pagamento para pagar com cartão de crédito, débito ou outras opções:
                  </p>
                  
                  <div className="flex items-center space-x-2">
                    <code className="bg-neutral-100 px-2 sm:px-3 py-2 rounded text-xs sm:text-sm font-mono flex-1 break-all overflow-hidden">
                      {paymentLink}
                    </code>
                    <button
                      onClick={() => copyToClipboard(paymentLink, 'link')}
                      className="p-2 text-neutral-500 hover:text-primary-600 transition-colors flex-shrink-0"
                      title="Copiar link"
                    >
                      {copiedItem === 'link' ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <button
                    onClick={() => copyToClipboard(paymentLink, 'link')}
                    className="w-full bg-primary-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <Copy className="h-4 sm:h-5 w-4 sm:w-5" />
                    <span>Copiar Link de Pagamento</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Copy Confirmation */}
            {copiedItem && (
              <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm">
                ✓ {copiedItem === 'pix' ? 'Chave PIX' : 'Link'} copiado!
              </div>
            )}

            {/* Important Information */}
            <div className="mt-6 sm:mt-8 p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-primary-800 font-medium mb-2">Informações Importantes</p>
                  <ul className="text-primary-700 text-sm space-y-1">
                    <li>• O pagamento deve ser confirmado até 7 dias antes do retiro</li>
                    <li>• Após o pagamento, você sera colocado no grupo do retiro</li>
                    <li>• Em caso de dúvidas, entre em contato com os numeros do inicio</li>
                    <li>• A inscrição só será efetivada após a confirmação do pagamento</li>
                    <li>• Guarde o comprovante de pagamento para apresentar no retiro</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center mt-6 sm:mt-8 space-y-4">
          <Link
            to="/"
            className="inline-block bg-neutral-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-neutral-700 transition-colors text-sm sm:text-base"
          >
            Voltar ao Início
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Payment;