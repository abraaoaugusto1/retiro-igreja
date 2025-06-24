import emailjs from 'emailjs-com';
import jsPDF from 'jspdf';
import { RegistrationData } from '../types/registration';

// Configuração do EmailJS - substitua pelos seus IDs
const EMAILJS_SERVICE_ID = 'service_dzfeqva';
const EMAILJS_TEMPLATE_ID_USER = 'template_usuario';
const EMAILJS_TEMPLATE_ID_ADMIN = 'template_admin';
const EMAILJS_PUBLIC_KEY = 'o2hxuIZ7KxO2ULUfG';

// Inicializa o EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// Gera PDF com os dados do cadastro
const generateRegistrationPDF = (registration: RegistrationData): string => {
  const doc = new jsPDF();
  let yPosition = 20;

  // Cabeçalho
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Confirmação de Inscrição', 20, yPosition);
  
  yPosition += 15;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, 20, yPosition);
  
  yPosition += 20;

  // Dados Pessoais
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Dados Pessoais:', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nome: ${registration.personalInfo.fullName}`, 20, yPosition);
  yPosition += 6;
  doc.text(`E-mail: ${registration.personalInfo.email}`, 20, yPosition);
  yPosition += 6;
  doc.text(`Telefone: ${registration.personalInfo.phone}`, 20, yPosition);
  yPosition += 6;
  doc.text(`Idade: ${registration.personalInfo.age} anos`, 20, yPosition);
  yPosition += 15;

  // Contato de Emergência
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Contato de Emergência:', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nome: ${registration.emergencyContact.name}`, 20, yPosition);
  yPosition += 6;
  doc.text(`Telefone: ${registration.emergencyContact.phone}`, 20, yPosition);
  yPosition += 6;
  doc.text(`Parentesco: ${registration.emergencyContact.relationship}`, 20, yPosition);
  yPosition += 15;

  // Informações da Igreja
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Informações da Igreja:', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Status: ${registration.churchInfo.isMember ? 'Sim' : 'Não'}`, 20, yPosition);
  yPosition += 6;
  
  if (!registration.churchInfo.isMember && registration.churchInfo.church) {
    doc.text(`Igreja: ${registration.churchInfo.church}`, 20, yPosition);
    yPosition += 6;
  }
  yPosition += 10;

  // Endereço
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Endereço:', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`${registration.address.street}`, 20, yPosition);
  yPosition += 6;
  doc.text(`${registration.address.neighborhood} - CEP: ${registration.address.postalCode}`, 20, yPosition);
  yPosition += 15;

  // Necessidades Especiais
  if (registration.specialNeeds.dietaryRestrictions || 
      registration.specialNeeds.specialRequirements || 
      registration.specialNeeds.accessibility) {
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Necessidades Especiais:', 20, yPosition);
    yPosition += 10;

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    
    if (registration.specialNeeds.dietaryRestrictions) {
      doc.text(`Restrições Alimentares: ${registration.specialNeeds.dietaryRestrictions}`, 20, yPosition);
      yPosition += 6;
    }
    
    if (registration.specialNeeds.accessibility) {
      doc.text('Necessita Acessibilidade: Sim', 20, yPosition);
      yPosition += 6;
    }
    
    if (registration.specialNeeds.specialRequirements) {
      const lines = doc.splitTextToSize(`Outras Necessidades: ${registration.specialNeeds.specialRequirements}`, 170);
      lines.forEach((line: string) => {
        doc.text(line, 20, yPosition);
        yPosition += 6;
      });
    }
  }

  // Retorna o PDF como base64
  return doc.output('datauristring');
};

// Envia email de confirmação para o usuário
export const sendUserConfirmationEmail = async (registration: RegistrationData): Promise<boolean> => {
  try {
    const templateParams = {
      to_name: registration.personalInfo.fullName,
      registration_id: registration.id,
      registration_date: new Date(registration.registrationDate).toLocaleDateString('pt-BR'),
      to_email: registration.personalInfo.email,
      phone: registration.personalInfo.phone,
      age: registration.personalInfo.age,
      is_member: registration.churchInfo.isMember ? 'Sim' : 'Não',
      church: registration.churchInfo.church || 'Igreja ADPR',
      emergency_contact: registration.emergencyContact.name,
      emergency_phone: registration.emergencyContact.phone,
      emergency_relationship: registration.emergencyContact.relationship,
      retreat_name: '"Jovem, Qual teu alvo?" Fp 3;14',
      retreat_location: 'Chácara Ebenézer',
      retreat_start: '25/07/2025 às 07:00',
      retreat_end: '27/07/2025 às 22:00',
      contact_stephanie: '61 99876 - 2089/Stephanie',
      whatsapp_stephanie_number: '5561998762089',
      contact_ivanildes: '61 98462 - 4381/Ivanildes',
      whatsapp_ivanildes_number: '5561984624381',
      contact_ladyvania: '83 9383 - 2746/Ladyvania',
      whatsapp_ladyvania_number: '558393832746',
      to_pix: registration.pixcode,
    };

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID_USER, templateParams);
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de confirmação:', error);
    return false;
  }
};

// Envia email com PDF para administração
export const sendAdminNotificationEmail = async (registration: RegistrationData): Promise<boolean> => {
  try {
    const pdfBase64 = generateRegistrationPDF(registration);
    
    const templateParams = {
      participant_name: registration.personalInfo.fullName,
      participant_email: registration.personalInfo.email,
      participant_phone: registration.personalInfo.phone,
      participant_age: registration.personalInfo.age,
      registration_date: new Date(registration.registrationDate).toLocaleDateString('pt-BR'),
      is_member: registration.churchInfo.isMember ? 'Sim' : 'Não',
      church: registration.churchInfo.church || 'Igreja ADPR',
      emergency_contact: registration.emergencyContact.name,
      emergency_phone: registration.emergencyContact.phone,
      emergency_relationship: registration.emergencyContact.relationship,
      address: `${registration.address.street}, ${registration.address.neighborhood} - ${registration.address.postalCode}`,
      dietary_restrictions: registration.specialNeeds.dietaryRestrictions || 'Nenhuma',
      accessibility: registration.specialNeeds.accessibility ? 'Sim' : 'Não',
      special_requirements: registration.specialNeeds.specialRequirements || 'Nenhuma',
      pdf_attachment: pdfBase64,
    };

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID_ADMIN, templateParams);
    return true;
  } catch (error) {
    console.error('Erro ao enviar email para administração:', error);
    return false;
  }
};