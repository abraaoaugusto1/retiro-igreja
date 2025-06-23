import React from 'react';
import { CheckCircle, User, Church, Heart, MapPin, Phone } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';

interface ReviewStepProps {
  onSubmit: () => void;
  onPrev: () => void;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ onSubmit, onPrev }) => {
  const { currentFormData } = useRegistration();

  const formatData = () => {
    return {
      personalInfo: currentFormData.personalInfo || {
        fullName: '',
        email: '',
        phone: '',
        age: 0,
        photo: ''
      },
      emergencyContact: currentFormData.emergencyContact || {
        name: '',
        phone: '',
        relationship: ''
      },
      churchInfo: currentFormData.churchInfo || {
        isMember: true,
        church: ''
      },
      specialNeeds: currentFormData.specialNeeds || {
        dietaryRestrictions: '',
        specialRequirements: '',
        accessibility: false
      },
      address: currentFormData.address || {
        street: '',
        neighborhood: '',
        postalCode: ''
      }
    };
  };

  const data = formatData();

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <CheckCircle className="h-12 w-12 text-primary-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-primary-800 mb-2">Revisão dos Dados</h2>
        <p className="text-neutral-600">Confira suas informações antes de finalizar a inscrição</p>
      </div>

      <div className="space-y-6">
        {/* Personal Info */}
        <div className="bg-neutral-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-primary-600" />
              <h3 className="font-semibold text-neutral-800">Dados Pessoais</h3>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.personalInfo.photo && (
              <div className="sm:col-span-2 flex justify-center mb-4">
                <img 
                  src={data.personalInfo.photo} 
                  alt="Foto de perfil" 
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary-200"
                />
              </div>
            )}
            <div>
              <p className="text-sm text-neutral-600">Nome</p>
              <p className="font-medium text-neutral-800">{data.personalInfo.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">E-mail</p>
              <p className="font-medium text-neutral-800">{data.personalInfo.email}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">Telefone</p>
              <p className="font-medium text-neutral-800">{data.personalInfo.phone}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">Idade</p>
              <p className="font-medium text-neutral-800">{data.personalInfo.age} anos</p>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-neutral-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Phone className="h-5 w-5 text-primary-600" />
            <h3 className="font-semibold text-neutral-800">Contato de Emergência</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-neutral-600">Nome</p>
              <p className="font-medium text-neutral-800">{data.emergencyContact.name}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">Telefone</p>
              <p className="font-medium text-neutral-800">{data.emergencyContact.phone}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-neutral-600">Parentesco</p>
              <p className="font-medium text-neutral-800">{data.emergencyContact.relationship}</p>
            </div>
          </div>
        </div>

        {/* Church Info */}
        <div className="bg-neutral-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Church className="h-5 w-5 text-primary-600" />
            <h3 className="font-semibold text-neutral-800">Informações da Igreja</h3>
          </div>
          
          <div className="space-y-2">
            <div>
              <p className="text-sm text-neutral-600">Status</p>
              <p className="font-medium text-neutral-800">
                {data.churchInfo.isMember ? 'Membro da igreja local' : 'Visitante'}
              </p>
            </div>
            {!data.churchInfo.isMember && data.churchInfo.church && (
              <div>
                <p className="text-sm text-neutral-600">Igreja</p>
                <p className="font-medium text-neutral-800">{data.churchInfo.church}</p>
              </div>
            )}
          </div>
        </div>

        {/* Special Needs */}
        <div className="bg-neutral-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Heart className="h-5 w-5 text-primary-600" />
            <h3 className="font-semibold text-neutral-800">Necessidades Especiais</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-neutral-600">Restrições Alimentares</p>
              <p className="font-medium text-neutral-800">
                {data.specialNeeds.dietaryRestrictions || 'Nenhuma'}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">Acessibilidade</p>
              <p className="font-medium text-neutral-800">
                {data.specialNeeds.accessibility ? 'Necessita acomodações especiais' : 'Não necessita'}
              </p>
            </div>
            {data.specialNeeds.specialRequirements && (
              <div>
                <p className="text-sm text-neutral-600">Outras Necessidades</p>
                <p className="font-medium text-neutral-800">{data.specialNeeds.specialRequirements}</p>
              </div>
            )}
          </div>
        </div>

        {/* Address */}
        <div className="bg-neutral-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="h-5 w-5 text-primary-600" />
            <h3 className="font-semibold text-neutral-800">Endereço</h3>
          </div>
          
          <div className="space-y-2">
            <div>
              <p className="text-sm text-neutral-600">Endereço</p>
              <p className="font-medium text-neutral-800">{data.address.street}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-neutral-600">Cidade</p>
                <p className="font-medium text-neutral-800">{data.address.neighborhood}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">CEP</p>
                <p className="font-medium text-neutral-800">{data.address.postalCode}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <CheckCircle className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-primary-800 font-medium mb-2">Confirmação de Dados</p>
              <p className="text-primary-700 text-sm mb-3">
                Ao finalizar a inscrição, você confirma que todas as informações fornecidas são verdadeiras 
                e se compromete a participar do retiro conforme as diretrizes estabelecidas.
              </p>
              <p className="text-primary-700 text-sm">
                Após a confirmação, você receberá um e-mail com seus dados e será direcionado para a página 
                de pagamento. Nossa equipe também será notificada sobre sua inscrição.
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
          onClick={onSubmit}
          className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 flex items-center space-x-2"
        >
          <CheckCircle className="h-5 w-5" />
          <span>Finalizar Inscrição</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewStep;