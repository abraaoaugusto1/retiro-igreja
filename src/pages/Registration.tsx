import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PersonalInfoStep from '../components/registration/PersonalInfoStep';
import EmergencyContactStep from '../components/registration/EmergencyContactStep';
import ChurchInfoStep from '../components/registration/ChurchInfoStep';
import SpecialNeedsStep from '../components/registration/SpecialNeedsStep';
import AddressStep from '../components/registration/AddressStep';
import ReviewStep from '../components/registration/ReviewStep';
import ProgressBar from '../components/registration/ProgressBar';
import { useRegistration } from '../context/RegistrationContext';
import { sendUserConfirmationEmail, sendAdminNotificationEmail } from '../services/emailService';

const Registration: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { currentFormData, submitRegistration } = useRegistration();

  const totalSteps = 6;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(current => current - 1);
    }
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    
    try {
      // Submete a inscrição
      const registrationId = submitRegistration();
      
      // Busca os dados completos da inscrição
      const registrationData = {
        id: registrationId,
        ...currentFormData,
        registrationDate: new Date().toISOString(),
        paymentStatus: 'pending' as const
      };

      // Envia emails (não bloqueia o fluxo se falhar)
      try {
        await Promise.all([
          sendUserConfirmationEmail(registrationData as any),
          sendAdminNotificationEmail(registrationData as any)
        ]);
      } catch (emailError) {
        console.warn('Erro ao enviar emails:', emailError);
        // Continua o fluxo mesmo se os emails falharem
      }

      // Redireciona para pagamento
      navigate(`/pagamento/${registrationId}`);
    } catch (error) {
      console.error('Erro ao finalizar inscrição:', error);
      alert('Erro ao finalizar inscrição. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfoStep onNext={nextStep} />;
      case 2:
        return <EmergencyContactStep onNext={nextStep} onPrev={prevStep} />;
      case 3:
        return <ChurchInfoStep onNext={nextStep} onPrev={prevStep} />;
      case 4:
        return <SpecialNeedsStep onNext={nextStep} onPrev={prevStep} />;
      case 5:
        return <AddressStep onNext={nextStep} onPrev={prevStep} />;
      case 6:
        return <ReviewStep onSubmit={handleComplete} onPrev={prevStep} />;
      default:
        return <PersonalInfoStep onNext={nextStep} />;
    }
  };

  const stepTitles = [
    'Dados Pessoais',
    'Contato de Emergência',
    'Informações da Igreja',
    'Necessidades Especiais',
    'Endereço',
    'Revisão'
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-800 mb-2">
            Inscrição para o Retiro
          </h1>
          <p className="text-neutral-600">
            Passo {currentStep} de {totalSteps}: {stepTitles[currentStep - 1]}
          </p>
        </div>

        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

        <div className="bg-white rounded-xl shadow-lg border border-primary-100 overflow-hidden">
          {isSubmitting ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-neutral-600">Finalizando sua inscrição...</p>
            </div>
          ) : (
            renderStep()
          )}
        </div>
      </div>
    </div>
  );
};

export default Registration;