const whatsappNumber = '5585988221375';

const messages = {
  geral:
    'Olá, Maysa! Conheci o Finanças de Pais para Filhos e gostaria de conversar.',
  mentoria:
    'Olá, Maysa! Gostaria de conhecer a mentoria financeira pessoal e familiar.',
  palestra:
    'Olá, Maysa! Gostaria de solicitar uma proposta de palestra ou treinamento para minha organização.',
  consultoria:
    'Olá, Maysa! Conheci seu trabalho pelo site Finanças de Pais para Filhos e gostaria de saber mais sobre seus serviços de consultoria financeira.',
  escola:
    'Olá, Maysa! Gostaria de conversar sobre educação financeira para a nossa escola.',
  livro:
    'Olá, Maysa! Gostaria de saber se há exemplar físico autografado do livro Há Luz no Fim das Contas disponível.',
};

export function getWhatsAppContact(topic) {
  const message =
    typeof topic === 'string' && Object.hasOwn(messages, topic)
      ? messages[topic]
      : messages.geral;

  return {
    message,
    url: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
  };
}
