// Formato dos dados que vêm da API

export interface Oracao {
  id: number
  nome: string
  oracao: string
  oracao_latim?: string | null
}

export interface Misterio {
  id_terco: number
  terco: string
  dias_terco: string
  misterio: string
  ordem_misterio: number
  passagem: string
  texto: string
}

export interface DadosRosario {
  misterios: Misterio[]
  oracoes: Oracao[]
}

export type Idioma = 'pt' | 'lat'

// Um texto com versão em português e em latim
export interface TextoBilingue {
  pt: string
  lat: string
}
