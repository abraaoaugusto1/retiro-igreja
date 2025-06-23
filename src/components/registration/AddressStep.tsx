import React, { useState } from 'react';
import { MapPin, Home } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { formatCEP, validateCEP } from '../../utils/formatters';

interface AddressStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const AddressStep: React.FC<AddressStepProps> = ({ onNext, onPrev }) => {
  const { currentFormData, updateFormData } = useRegistration();
  const [formData, setFormData] = useState({
    street: currentFormData.address?.street || '',
    neighborhood: currentFormData.address?.neighborhood || '',
    postalCode: currentFormData.address?.postalCode || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value;
    
    // Aplica formatação automática para CEP
    if (field === 'postalCode') {
      formattedValue = formatCEP(value);
    }
    
    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.street.trim()) {
      newErrors.street = 'Endereço é obrigatório';
    }

    if (!formData.neighborhood.trim()) {
      newErrors.neighborhood = 'Bairro é obrigatório';
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'CEP é obrigatório';
    } else if (!validateCEP(formData.postalCode)) {
      newErrors.postalCode = 'CEP deve ter 8 dígitos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      updateFormData({ address: formData });
      onNext();
    }
  };

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <MapPin className="h-12 w-12 text-primary-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-primary-800 mb-2">Endereço</h2>
        <p className="text-neutral-600">Precisamos do seu endereço para eventuais comunicações</p>
      </div>

      <div className="space-y-6">
        {/* Street Address */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Endereço Completo *
          </label>
          <div className="relative">
            <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <input
              type="text"
              value={formData.street}
              onChange={(e) => handleInputChange('street', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                errors.street ? 'border-red-500' : 'border-neutral-300'
              }`}
              placeholder="Rua, número, complemento"
            />
          </div>
          {errors.street && (
            <p className="text-red-500 text-sm mt-1">{errors.street}</p>
          )}
        </div>

        {/* neighborhood and Postal Code */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Bairro *
            </label>
            <input
              type="text"
              value={formData.neighborhood}
              onChange={(e) => handleInputChange('neighborhood', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                errors.neighborhood ? 'border-red-500' : 'border-neutral-300'
              }`}
              placeholder="Seu Bairro"
            />
            {errors.neighborhood && (
              <p className="text-red-500 text-sm mt-1">{errors.neighborhood}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              CEP *
            </label>
            <input
              type="text"
              value={formData.postalCode}
              onChange={(e) => handleInputChange('postalCode', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                errors.postalCode ? 'border-red-500' : 'border-neutral-300'
              }`}
              placeholder="00000-000"
              maxLength={9}
            />
            {errors.postalCode && (
              <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>
            )}
          </div>
        </div>

        {/* Information Box */}
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <MapPin className="h-5 w-5 text-primary-600 mt-0.5" />
            <div>
              <p className="text-primary-800 font-medium mb-1">Privacidade Garantida</p>
              <p className="text-primary-700 text-sm">
                Suas informações pessoais são mantidas em total privacidade e usadas apenas 
                para comunicações relacionadas ao retiro. Não compartilhamos seus dados com terceiros.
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

export default AddressStep;