import type { ButtonHTMLAttributes } from 'react';
import styles from './style.module.css';

// Estendemos os atributos padrões do HTML para o nosso botão
interface BotaoPadraoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  // O children aqui já é coberto pelo ButtonHTMLAttributes, 
  // mas ele vai representar o texto de dentro do botão (ex: "Inserir Curso")
}

export function BotaoPadrao({ className, children, ...rest }: BotaoPadraoProps) {
  return (
    <button 
      className={`${styles.botao} ${className || ''}`} 
      {...rest}
    >
      {children}
    </button>
  );
}
