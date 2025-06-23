# Site para Retiro de Igreja

Este é um site completo para gerenciar inscrições de retiro espiritual, desenvolvido com React, TypeScript e Tailwind CSS.

## 📋 Funcionalidades

- **Página inicial animada** com informações do retiro
- **Formulário de inscrição multi-etapas** com validação
- **Sistema de pagamento** com QR Code PIX e link personalizado
- **Envio automático de emails** de confirmação
- **Design responsivo** mobile-first
- **Formatação automática** de telefone e CEP

## 🏗️ Estrutura do Projeto

### 📁 Componentes Principais

#### `src/App.tsx`
- **Função**: Componente raiz da aplicação
- **Responsabilidades**: 
  - Configuração do roteamento principal
  - Envolvimento da aplicação com o contexto de registro
  - Definição das rotas principais (Home, Registro, Pagamento)

#### `src/components/Layout.tsx`
- **Função**: Layout base da aplicação
- **Responsabilidades**:
  - Header com navegação principal
  - Footer com informações da igreja
  - Navegação mobile responsiva
  - Estrutura visual consistente em todas as páginas

### 📄 Páginas

#### `src/pages/Home.tsx`
- **Função**: Página inicial do site
- **Responsabilidades**:
  - Apresentação do retiro com animações
  - Informações sobre data, local e público-alvo
  - Seção de funcionalidades do retiro
  - Call-to-action para inscrição
  - Design atrativo com gradientes e cards

#### `src/pages/Registration.tsx`
- **Função**: Página de inscrição multi-etapas
- **Responsabilidades**:
  - Gerenciamento do fluxo de 6 etapas de inscrição
  - Controle de navegação entre etapas
  - Envio de emails automáticos após finalização
  - Redirecionamento para página de pagamento
  - Indicador de progresso visual

#### `src/pages/Payment.tsx`
- **Função**: Página de finalização do pagamento
- **Responsabilidades**:
  - Exibição do resumo da inscrição
  - Geração de QR Code PIX
  - Link de pagamento personalizado
  - Funcionalidade de copiar chave PIX e link
  - Informações importantes sobre o pagamento

### 🔧 Componentes de Registro

#### `src/components/registration/PersonalInfoStep.tsx`
- **Função**: Primeira etapa - dados pessoais
- **Responsabilidades**:
  - Coleta de nome, email, telefone e idade
  - Upload opcional de foto de perfil
  - Formatação automática do telefone
  - Validação de idade mínima (12 anos)
  - Validação de email e telefone

#### `src/components/registration/EmergencyContactStep.tsx`
- **Função**: Segunda etapa - contato de emergência
- **Responsabilidades**:
  - Coleta de dados do contato de emergência
  - Seleção de parentesco/relacionamento
  - Formatação automática do telefone
  - Validação de campos obrigatórios

#### `src/components/registration/ChurchInfoStep.tsx`
- **Função**: Terceira etapa - informações da igreja
- **Responsabilidades**:
  - Identificação se é membro ou visitante
  - Campo opcional para nome da igreja (visitantes)
  - Interface intuitiva com radio buttons
  - Mensagens personalizadas baseadas na seleção

#### `src/components/registration/SpecialNeedsStep.tsx`
- **Função**: Quarta etapa - necessidades especiais
- **Responsabilidades**:
  - Coleta de restrições alimentares
  - Seleção rápida de restrições comuns
  - Campo para necessidades de acessibilidade
  - Área para outras necessidades especiais
  - Interface amigável com botões de seleção

#### `src/components/registration/AddressStep.tsx`
- **Função**: Quinta etapa - endereço
- **Responsabilidades**:
  - Coleta de endereço completo
  - Formatação automática do CEP
  - Validação de CEP (8 dígitos)
  - Campos para rua, cidade e CEP
  - Informações sobre privacidade

#### `src/components/registration/ReviewStep.tsx`
- **Função**: Sexta etapa - revisão dos dados
- **Responsabilidades**:
  - Exibição organizada de todos os dados coletados
  - Seções separadas por tipo de informação
  - Confirmação final antes do envio
  - Informações sobre próximos passos

#### `src/components/registration/ProgressBar.tsx`
- **Função**: Indicador de progresso
- **Responsabilidades**:
  - Barra de progresso visual
  - Numeração das etapas
  - Indicação da etapa atual
  - Percentual de conclusão

### 🛠️ Utilitários e Serviços

#### `src/utils/formatters.ts`
- **Função**: Funções de formatação e validação
- **Responsabilidades**:
  - `formatPhone()`: Formata telefone para (11) 99999-9999
  - `formatCEP()`: Formata CEP para 00000-000
  - `validateAge()`: Valida idade entre 12 e 120 anos
  - `validatePhone()`: Valida se telefone tem 11 dígitos
  - `validateCEP()`: Valida se CEP tem 8 dígitos

#### `src/services/emailService.ts`
- **Função**: Serviço de envio de emails
- **Responsabilidades**:
  - `sendUserConfirmationEmail()`: Envia confirmação para o usuário
  - `sendAdminNotificationEmail()`: Envia notificação com PDF para admin
  - `generateRegistrationPDF()`: Gera PDF com dados da inscrição
  - Integração com EmailJS para envio automático

#### `src/context/RegistrationContext.tsx`
- **Função**: Contexto global para gerenciar dados de inscrição
- **Responsabilidades**:
  - Armazenamento temporário dos dados do formulário
  - Funções para atualizar dados entre etapas
  - Submissão final da inscrição
  - Geração de ID único para cada inscrição
  - Recuperação de dados de inscrição por ID

### 🎨 Componentes Visuais

#### `src/components/AnimatedSection.tsx`
- **Função**: Componente para animações de entrada
- **Responsabilidades**:
  - Animações baseadas em scroll (Intersection Observer)
  - Diferentes tipos de animação (fade-in, slide-up, slide-in-right)
  - Delays configuráveis para efeitos sequenciais
  - Melhoria da experiência visual

#### `src/components/QRCodeCanvas.tsx`
- **Função**: Gerador de QR Code
- **Responsabilidades**:
  - Geração de QR Code para chave PIX
  - Customização de cores e tamanho
  - Renderização em canvas HTML5
  - Integração com biblioteca qrcode

### 📊 Tipos e Interfaces

#### `src/types/registration.ts`
- **Função**: Definições de tipos TypeScript
- **Responsabilidades**:
  - `RegistrationData`: Interface completa dos dados de inscrição
  - `FormData`: Interface para dados do formulário (sem metadados)
  - Tipagem forte para melhor desenvolvimento e manutenção

## 🚀 Como Usar

### 1. Instalação
```bash
npm install
```

### 2. Configuração do EmailJS
Para o envio automático de emails, você precisa configurar o EmailJS:

1. Crie uma conta em [EmailJS](https://www.emailjs.com/)
2. Configure um serviço de email
3. Crie templates para:
   - Confirmação do usuário (`template_confirmacao_usuario`)
   - Notificação do admin (`template_novo_cadastro_admin`)
4. Atualize as constantes em `src/services/emailService.ts`:
   ```typescript
   const EMAILJS_SERVICE_ID = 'seu_service_id';
   const EMAILJS_TEMPLATE_ID_USER = 'template_confirmacao_usuario';
   const EMAILJS_TEMPLATE_ID_ADMIN = 'template_novo_cadastro_admin';
   const EMAILJS_PUBLIC_KEY = 'sua_public_key';
   ```

### 3. Configuração de Pagamento
Atualize os dados de pagamento em `src/pages/Payment.tsx`:
```typescript
const pixKey = "sua_chave_pix@email.com";
const paymentLink = "https://seu-link-de-pagamento.com";
```

### 4. Execução
```bash
npm run dev
```

## 🎨 Design e Estilo

### Paleta de Cores
- **Primary**: Tons terrosos (#8B4513 - Saddle Brown)
- **Secondary**: Tons dourados (#DAA520 - Goldenrod)
- **Neutral**: Tons de cinza para texto e backgrounds
- **Accent**: Verde e vermelho para estados de sucesso/erro

### Responsividade
- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Animações
- **Entrada suave**: Elementos aparecem gradualmente
- **Transições**: Hover states e mudanças de estado
- **Micro-interações**: Feedback visual para ações do usuário

## 📱 Funcionalidades Mobile

- **Navegação inferior**: Menu fixo na parte inferior em mobile
- **Formulários otimizados**: Campos adequados para toque
- **Imagens responsivas**: Adaptação automática de tamanhos
- **Performance**: Carregamento otimizado para conexões lentas

## 🔒 Validações

### Campos Obrigatórios
- Nome completo
- Email válido
- Telefone (11 dígitos)
- Idade (12-120 anos)
- Contato de emergência completo
- Endereço completo com CEP válido

### Formatação Automática
- **Telefone**: (11) 99999-9999
- **CEP**: 00000-000
- **Validação em tempo real** durante digitação

## 📧 Sistema de Emails

### Email do Usuário
- Confirmação da inscrição
- Dados resumidos
- Instruções para pagamento
- Informações de contato

### Email do Administrador
- Notificação de nova inscrição
- PDF anexo com todos os dados
- Informações completas do participante
- Dados de contato de emergência

## 🛡️ Segurança e Privacidade

- **Dados locais**: Informações armazenadas apenas no navegador
- **Validação client-side**: Verificação imediata de dados
- **Sanitização**: Limpeza de inputs do usuário
- **Privacidade**: Política clara sobre uso dos dados

## 🔧 Tecnologias Utilizadas

- **React 18**: Framework principal
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Framework de estilos
- **React Router**: Navegação entre páginas
- **EmailJS**: Envio de emails
- **jsPDF**: Geração de PDFs
- **QRCode**: Geração de QR Codes
- **Lucide React**: Ícones
- **Vite**: Build tool e dev server

## 📈 Performance

- **Lazy Loading**: Carregamento sob demanda
- **Otimização de imagens**: Compressão automática
- **Bundle splitting**: Divisão do código
- **Caching**: Cache de recursos estáticos

Este site oferece uma experiência completa e profissional para inscrições de retiro, com foco na usabilidade, design atrativo e funcionalidades robustas.