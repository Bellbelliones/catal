export interface Utilizador {
  id: number;
  nome: string;
  email: string;
  palavra_passe_hash: string;
  perfil: string;
}

export interface Turma {
  id: number;
  nome: string;
  ano_classe: string;
  curso: string;
  arquivada: boolean;
}

export interface Aluno {
  id: number;
  nome: string;
  data_nascimento: string;
  numero_processo: string;
  turma_id: number;
}

export interface Ocorrencia {
  id: number;
  data: string;
  hora: string;
  local: string;
  tipo: string;
  descricao: string;
  registada_por: number;
}

export interface AlunoOcorrencia {
  id: number;
  aluno_id: number;
  ocorrencia_id: number;
}

export interface Participante {
  id: number;
  ocorrencia_id: number;
  utilizador_id: number;
  papel: string;
}

export interface Medida {
  id: number;
  aluno_ocorrencia_id: number;
  descricao: string;
  data: string;
  estado: string;
}
