const NUMERO = '5511953493258'

export const whatsapp = (texto = 'Olá! Vim pelo site e gostaria de agendar um horário.') =>
  `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`

export const INSTAGRAM = 'https://www.instagram.com/imperio_consultorio/'
export const ENDERECO = 'Rua Marina La Regina, 213 - Centro, Poá - SP'
export const MAPA = `https://www.google.com/maps?q=${encodeURIComponent(ENDERECO)}`

export const servicos = [
  {
    nome: 'Acupuntura',
    texto: 'Técnica com agulhas finas, aplicada por fisioterapeuta especializada, como parte do seu tratamento.',
    mensagem: 'Olá! Gostaria de saber sobre a acupuntura.'
  },
  {
    nome: 'Estética',
    texto: 'Cuidados estéticos com orientação da nossa esteticista, de acordo com o que você procura.',
    mensagem: 'Olá! Gostaria de saber sobre os serviços de estética.'
  },
  {
    nome: 'Fisioterapia da coluna',
    texto: 'Atendimento voltado à coluna vertebral, para quem convive com dor nas costas, no pescoço ou na lombar.',
    mensagem: 'Olá! Gostaria de saber sobre a fisioterapia para coluna.'
  },
  {
    nome: 'Fisioterapia esportiva',
    texto: 'Atendimento para prevenção e recuperação de lesões relacionadas à prática esportiva.',
    mensagem: 'Olá! Gostaria de saber sobre a fisioterapia esportiva.'
  },
  {
    nome: 'Fisioterapia ortopédica',
    texto: 'Tratamento fisioterapêutico para dores e lesões musculares, articulares e ósseas.',
    mensagem: 'Olá! Gostaria de saber sobre a fisioterapia ortopédica.'
  },
  {
    nome: 'Pilates',
    texto: 'Exercícios orientados para trabalhar força, flexibilidade, equilíbrio e consciência corporal.',
    mensagem: 'Olá! Gostaria de saber sobre as aulas de Pilates.'
  },
  {
    nome: 'Recovery',
    texto: 'Cuidados para auxiliar na recuperação muscular após atividades físicas.',
    mensagem: 'Olá! Gostaria de saber sobre o Recovery.'
  }
]

export const equipe = [
  { nome: 'Dr. Denner Reis', cargo: 'Fisioterapeuta', area: 'Especialista em coluna vertebral', foto: './img/denner.webp' },
  { nome: 'Dra. Mariana Reis', cargo: 'Fisioterapeuta', area: 'Especialista em acupuntura', foto: './img/mariana.webp' },
  { nome: 'Vitória Silva', cargo: 'Esteticista', area: 'Estética', foto: './img/vitoria.webp' },
  { nome: 'Nicolas Paixão', cargo: 'Fisioterapeuta', area: 'Fisioterapia', foto: './img/nicolas-paixao.png' }
]
