import type { InputHTMLAttributes } from 'react';
import styles from './style.module.css';

// Estendemos os atributos padrões do HTML para o nosso Input
interface InputPadraoProps extends InputHTMLAttributes<HTMLInputElement> {
  // Você pode adicionar propriedades customizadas aqui no futuro se precisar,
  // mas o 'InputHTMLAttributes' já traz id, type, placeholder, value, onChange, etc.
}

export function InputPadrao({ className, ...rest }: InputPadraoProps) {
  return (
    <input 
      // Junta a classe base do módulo CSS com qualquer classe extra passada via props
      className={`${styles.input} ${className || ''}`} 
      {...rest} // Espalha todas as outras propriedades (placeholder, id, etc) no elemento
    />
  );
}
