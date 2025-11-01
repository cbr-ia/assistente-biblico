import React from 'react';
import type { FontSize } from '../App';
import Mascot from './Mascot';

interface WelcomeMessageProps {
  fontSize: FontSize;
  username: string;
}

const WelcomeMessage: React.FC<WelcomeMessageProps> = ({ fontSize, username }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left mb-4 sm:space-x-4">
      <div className="mb-4 sm:mb-0">
        <Mascot isThinking={false} />
      </div>
      <div className="w-full max-w-[95%] sm:max-w-xl lg:max-w-2xl px-4 py-3 rounded-lg sm:rounded-bl-none shadow-md bg-white text-gray-800">
        <p className={`${fontSize} leading-relaxed`}>
          Graça e paz, {username}! Eu sou o Assistente Virtual Bíblico, seu guia bíblico. Como posso ajudá-lo em seus estudos hoje?
        </p>
        <p className={`${fontSize} mt-2 leading-relaxed`}>
          Use o painel de navegação à esquerda para explorar os livros da Bíblia ou simplesmente me faça uma pergunta abaixo.
        </p>
      </div>
    </div>
  );
};

export default WelcomeMessage;
