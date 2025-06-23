import React, { useState } from 'react';
import { Heart, AlertCircle, Utensils } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';

interface SpecialNeedsStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const SpecialNeedsStep: React.FC<SpecialNeedsStepProps> = ({ onNext, onPrev }) => {
  const { currentFormData, updateFormData } = useRegistration();
  const [formData, setFormData] = useState({
    dietaryRestrictions: currentFormData.specialNeeds?.dietaryRestrictions || '',
    specialRequirements: currentFormData.specialNeeds?.specialRequirements || '',
    accessibility: currentFormData.specialNeeds?.accessibility || false,
  });

  const handleNext = () => {
    updateFormData({ specialNeeds: formData });
    onNext();
  };

  const commonDietaryOptions = [
    'Vegetariano',
    'Vegano',
    'Sem glúten',
    'Sem lactose',
    'Diabético',
    'Sem frutos do mar',
    'Sem carne vermelha'
  ];

  const toggleDietaryRestriction = (option: string) => {
    const current = formData.dietaryRestrictions.split(', ').filter(item => item);
    const index = current.indexOf(option);
    
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(option);
    }
    
    setFormData(prev => ({ 
      ...prev, 
      dietaryRestrictions: current.join(', ') 
    }));
  };

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-primary-800 mb-2">Cuidados Especiais (Se necessário)</h2>
        <p className="text-neutral-600">Queremos garantir que você tenha a melhor experiência possível</p>
      </div>

      <div className="space-y-8">
        {/* Dietary Restrictions */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Utensils className="h-5 w-5 text-primary-600" />
            <label className="text-sm font-medium text-neutral-700">
              Restrições Alimentares
            </label>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
            {commonDietaryOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => toggleDietaryRestriction(option)}
                className={`p-3 text-sm border rounded-lg transition-all ${
                  formData.dietaryRestrictions.includes(option)
                    ? 'bg-primary-100 border-primary-500 text-primary-700'
                    : 'border-neutral-300 text-neutral-600 hover:border-primary-300'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <textarea
            value={formData.dietaryRestrictions}
            onChange={(e) => setFormData(prev => ({ ...prev, dietaryRestrictions: e.target.value }))}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
            rows={3}
            placeholder="Descreva outras restrições alimentares ou alergias específicas..."
          />
        </div>

        {/* Accessibility */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="h-5 w-5 text-primary-600" />
            <label className="text-sm font-medium text-neutral-700">
              Acessibilidade
            </label>
          </div>
          
          <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors hover:bg-primary-50">
            <input
              type="checkbox"
              checked={formData.accessibility}
              onChange={(e) => setFormData(prev => ({ ...prev, accessibility: e.target.checked }))}
              className="text-primary-600 focus:ring-primary-500 h-5 w-5"
            />
            <div>
              <p className="font-medium text-neutral-800">Preciso de acomodações especiais</p>
              <p className="text-sm text-neutral-600">Cadeirante, mobilidade reduzida, ou outras necessidades de acessibilidade</p>
            </div>
          </label>
        </div>

        {/* Special Requirements */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Outras Necessidades Especiais
          </label>
          <textarea
            value={formData.specialRequirements}
            onChange={(e) => setFormData(prev => ({ ...prev, specialRequirements: e.target.value }))}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
            rows={4}
            placeholder="Descreva qualquer outra necessidade especial, medicações que precisa tomar, condições médicas que devemos estar cientes, ou qualquer outra informação importante para garantir seu bem-estar durante o retiro..."
          />
        </div>

        {/* Information Box */}
        <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Heart className="h-5 w-5 text-secondary-600 mt-0.5" />
            <div>
              <p className="text-secondary-800 font-medium mb-1">Nosso Compromisso</p>
              <p className="text-secondary-700 text-sm">
                Faremos o possível para atender todas as suas necessidades especiais. 
                Nossa equipe está preparada para cuidar de você com amor e atenção durante todo o retiro.
              </p>
            </div>
          </div>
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

export default SpecialNeedsStep;