import React, { useState } from 'react';
import { Church, Users } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';

interface ChurchInfoStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const ChurchInfoStep: React.FC<ChurchInfoStepProps> = ({ onNext, onPrev }) => {
  const { currentFormData, updateFormData } = useRegistration();
  const [formData, setFormData] = useState({
    isMember: currentFormData.churchInfo?.isMember ?? true,
    church: currentFormData.churchInfo?.church || '',
  });

  const handleNext = () => {
    updateFormData({ churchInfo: formData });
    onNext();
  };

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <Church className="h-12 w-12 text-primary-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-primary-800 mb-2">Informações da Igreja</h2>
        <p className="text-neutral-600">Nos ajude a conhecer melhor seu background</p>
      </div>

      <div className="space-y-6">
        {/* Member Status */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-4">
            Você é membro da nossa igreja local?
          </label>
          <div className="space-y-3">
            <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors hover:bg-primary-50">
              <input
                type="radio"
                name="isMember"
                checked={formData.isMember === true}
                onChange={() => setFormData(prev => ({ ...prev, isMember: true }))}
                className="text-primary-600 focus:ring-primary-500"
              />
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-medium text-neutral-800">Sim, sou membro</p>
                  <p className="text-sm text-neutral-600">Faço parte da congregação local</p>
                </div>
              </div>
            </label>
            
            <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors hover:bg-primary-50">
              <input
                type="radio"
                name="isMember"
                checked={formData.isMember === false}
                onChange={() => setFormData(prev => ({ ...prev, isMember: false }))}
                className="text-primary-600 focus:ring-primary-500"
              />
              <div className="flex items-center space-x-3">
                <Church className="h-5 w-5 text-secondary-600" />
                <div>
                  <p className="font-medium text-neutral-800">Não, sou visitante</p>
                  <p className="text-sm text-neutral-600">Venho de outra igreja ou comunidade</p>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Church Name (if not member) */}
        {!formData.isMember && (
          <div className="animate-slide-up">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Qual igreja você frequenta? (opcional)
            </label>
            <input
              type="text"
              value={formData.church}
              onChange={(e) => setFormData(prev => ({ ...prev, church: e.target.value }))}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              placeholder="Nome da sua igreja ou comunidade"
            />
          </div>
        )}

        {/* Information Box */}
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <p className="text-primary-800 font-medium mb-2">
            {formData.isMember ? 'Que alegria tê-lo conosco!' : 'Seja muito bem-vindo!'}
          </p>
          <p className="text-primary-700 text-sm">
            {formData.isMember 
              ? 'Como membro da nossa igreja, você já conhece nosso coração e missão. Este retiro será uma oportunidade especial de aprofundar ainda mais sua caminhada espiritual.'
              : 'Ficamos honrados em tê-lo como visitante em nosso retiro. Esta será uma ótima oportunidade para conhecer nossa comunidade e crescer espiritualmente conosco.'
            }
          </p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onPrev}
          className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
        >
          Voltar
        </button>
        <button
          onClick={handleNext}
          className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          Próximo
        </button>
      </div>
    </div>
  );
};

export default ChurchInfoStep;