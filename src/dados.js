const NUMERO = '5511953493258'

export const whatsapp = (texto = 'Olá! Vim pelo site e gostaria de agendar um horário.') =>
  `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`

export const INSTAGRAM = 'https://www.instagram.com/imperio_consultorio/'
export const ENDERECO = 'Rua Marina La Regina, 213 - Centro, Poá - SP'
export const MAPA = `https://www.google.com/maps?q=${encodeURIComponent(ENDERECO)}`

export const servicos = [
  {
    nome: 'Fisioterapia da coluna',
    texto: 'Atendimento voltado à coluna vertebral, para quem convive com dor nas costas, no pescoço ou na lombar.',
    mensagem: 'Olá! Gostaria de saber sobre a fisioterapia para coluna.'
  },
  {
    nome: 'Acupuntura',
    texto: 'Técnica com agulhas finas, aplicada por fisioterapeuta especializada, como parte do seu tratamento.',
    mensagem: 'Olá! Gostaria de saber sobre a acupuntura.'
  },
  {
    nome: 'Estética',
    texto: 'Cuidados estéticos com orientação da nossa esteticista, de acordo com o que você procura.',
    mensagem: 'Olá! Gostaria de saber sobre os serviços de estética.'
  }
]

export const equipe = [
  { nome: 'Dr. Denner Reis', cargo: 'Fisioterapeuta', area: 'Especialista em coluna vertebral', foto: './img/denner.webp' },
  { nome: 'Dra. Mariana Reis', cargo: 'Fisioterapeuta', area: 'Especialista em acupuntura', foto: './img/mariana.webp' },
  { nome: 'Vitória Silva', cargo: 'Esteticista', area: 'Estética', foto: './img/vitoria.webp' }
]
