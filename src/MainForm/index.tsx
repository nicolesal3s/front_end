import { useState, useEffect } from 'react';
import styles from './style.module.css';
import { Container } from '../components/Container';
import { InputPadrao } from '../components/InputPadrao';
import { BotaoPadrao } from '../components/BotaoPadrao';

interface DadosCurso {
  nomecurso: string;
  periodo: string;
}

interface MainFormProps {
  aoAdicionar: (curso: any) => void;
  aoAtualizar: (curso: any) => void;
  cursoEmEdicao: any | null;
}

export function MainForm({ aoAdicionar, aoAtualizar, cursoEmEdicao }: MainFormProps) {
  const [dadosCurso, setDadosCurso] = useState<DadosCurso>({ nomecurso: '', periodo: '' });

  useEffect(() => {
    if (cursoEmEdicao) {
      setDadosCurso({
        nomecurso: cursoEmEdicao.nome,
        periodo: cursoEmEdicao.periodo
      });
    } else {
      setDadosCurso({ nomecurso: '', periodo: '' });
    }
  }, [cursoEmEdicao]);

  const lidarComMudanca = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDadosCurso({
      ...dadosCurso,
      [e.target.name]: e.target.value
    });
  };

  const cadastrarCurso = (e: React.FormEvent) => {
    e.preventDefault(); 

    if (cursoEmEdicao) {
      const cursoAtualizado = {
        id: cursoEmEdicao.id, 
        nome: dadosCurso.nomecurso,
        periodo: dadosCurso.periodo
      };
      
      aoAtualizar(cursoAtualizado);
    } else {
      const cursoNovo = {
        id: "", 
        nome: dadosCurso.nomecurso, 
        periodo: dadosCurso.periodo
      };
      
      aoAdicionar(cursoNovo);
    }

    setDadosCurso({ nomecurso: '', periodo: '' });
  };

  return (
    <Container>
      <section className={styles.formularioContainer}>
        <h2 className={styles.titulo}>
          {cursoEmEdicao ? 'Editar Curso' : 'Cadastrar novo Curso'}
        </h2>
        
        <form onSubmit={cadastrarCurso}>
          <div className={styles.pularLinha}>
            <label htmlFor="nomecurso" className={styles.label}>Nome do Curso</label>
            <InputPadrao 
              type="text" 
              id="nomecurso" 
              name="nomecurso" 
              placeholder="Ex: Biologia" 
              value={dadosCurso.nomecurso}
              onChange={lidarComMudanca} 
              required
            />
          </div>

          <div className={styles.pularLinha}>
            <label htmlFor="periodo" className={styles.label}>Período</label>
            <select 
              id="periodo" 
              name="periodo" 
              value={dadosCurso.periodo}
              onChange={lidarComMudanca}
              required
              style={{ padding: '0.625rem', borderColor: 'var(--cor-divisor)', borderRadius: '4px', width: '100%' }}
            >
              <option value="">Selecione um período</option>
              <option value="MATUTINO">Matutino</option>
              <option value="VESPERTINO">Vespertino</option>
              <option value="NOTURNO">Noturno</option>
            </select>
          </div>

          <div className={styles.alinharBotao}>
            <BotaoPadrao type="submit">
              {cursoEmEdicao ? 'Salvar Alteração' : 'Inserir Curso'}
            </BotaoPadrao>
          </div>
        </form>
      </section>
    </Container>
  );
}
