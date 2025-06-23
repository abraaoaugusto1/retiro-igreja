import React, { useState } from 'react';
import { Phone, User, Heart } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { formatPhone, validatePhone } from '../../utils/formatters';

interface EmergencyContactStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const EmergencyContactStep: React.FC<EmergencyContactStepProps> = ({ onNext, onPrev }) => {
  const { currentFormData, updateFormData } = useRegistration();
  const [formData, setFormData] = useState({
    name: currentFormData.emergencyContact?.name || '',
    phone: currentFormData.emergencyContact?.phone || '',
    relationship: currentFormData.emergencyContact?.relationship || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value;
    
    // Aplica formatação automática para telefone
    if (field === 'phone') {
      formattedValue = formatPhone(value);
    }
    
    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome do contato é obrigatório';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Telefone deve ter 11 dígitos';
    }

    if (!formData.relationship.trim()) {
      newErrors.relationship = 'Parentesco é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      updateFormData({ emergencyContact: formData });
      onNext();
    }
  };

  const relationshipOptions = [
    'Pai', 'Mãe', 'Irmão(ã)', 'Filho(a)', 'Cônjuge', 'Avô/Avó', 
    'Tio(a)', 'Primo(a)', 'Amigo(a)', 'Outro'
  ];

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-primary-800 mb-2">Contato de Emergência</h2>
        <p className="text-neutral-600">Pessoa para contatar em caso de necessidade</p>
      </div>

      <div className="space-y-6">
        {/* Emergency Contact Name */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Nome Completo *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                errors.name ? 'border-red-500' : 'border-neutral-300'
              }`}
              placeholder="Nome da pessoa de contato"
            />
          </div>
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Emergency Contact Phone */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Telefone *
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                errors.phone ? 'border-red-500' : 'border-neutral-300'
              }`}
              placeholder="(11) 99999-9999"
              maxLength={15}
            />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Relationship */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Parentesco/Relação *
          </label>
          <select
            value={formData.relationship}
            onChange={(e) => handleInputChange('relationship', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
              errors.relationship ? 'border-red-500' : 'border-neutral-300'
            }`}
          >
            <option value="">Selecione o parentesco</option>
            {relationshipOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.relationship && (
            <p className="text-red-500 text-sm mt-1">{errors.relationship}</p>
          )}
        </div>

        {/* Custom Relationship */}
        {formData.relationship === 'Outro' && (
          <div className="animate-slide-up">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Especifique o parentesco
            </label>
            <input
              type="text"
              value={formData.relationship === 'Outro' ? '' : formData.relationship}
              onChange={(e) => handleInputChange('relationship', e.target.value)}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              placeholder="Ex: Padrinho, Madrinha, Pastor, etc."
            />
          </div>
        )}

        {/* Information Box */}
        <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Heart className="h-5 w-5 text-secondary-600 mt-0.5" />
            <div>
              <p className="text-secondary-800 font-medium mb-1">Sua Segurança é Importante</p>
              <p className="text-secondary-700 text-sm">
                Este contato será usado apenas em situações de emergência durante o retiro. 
                Mantenha os dados atualizados e certifique-se de que a pessoa esteja ciente 
                de que pode ser contatada.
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

export default EmergencyContactStep;