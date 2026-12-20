import { TextoBilingue } from '../models/terco'

// Orações e fórmulas que não vêm da API

export const SINAL_DA_CRUZ: TextoBilingue = {
  pt: 'Em nome do Pai, e do Filho e do Espírito Santo. Amém.',
  lat: 'In nomine Patris, et Filii, et Spiritus Sancti. Amen.'
}

export const OFERECIMENTO_TERCO: TextoBilingue = {
  pt: `Divino Jesus, eu vos ofereço este terço que vou rezar,
contemplando os mistérios da vossa Redenção.
Concedei-me, pela intercessão de Maria, vossa Mãe Santíssima, a quem me dirijo,
as graças necessárias para bem rezá-lo
para ganhar as indulgências desta santa devoção.`,
  lat: `Divine Iesu, tibi offero hoc Rosarium,
in meditatione mysteriorum Redemptionis nostrae.
Concede mihi, quaesumus,
per intercessionem Beatissimae Virginis Mariae, Matris tuae,
ad quam me converto,
gratias necessarias ad illud digne recitandum,
et indulgentias huius sanctae devotionis obtinendas.`
}

export const OFERECIMENTO_ROSARIO: TextoBilingue = {
  pt: `Divino Jesus, eu vos ofereço este rosário que vou rezar,
contemplando os mistérios da vossa Redenção.
Concedei-me, pela intercessão de Maria, vossa Mãe Santíssima, a quem me dirijo,
as graças necessárias para bem rezá-lo
para ganhar as indulgências desta santa devoção.`,
  lat: OFERECIMENTO_TERCO.lat
}

export const ORACAO_DE_FATIMA: TextoBilingue = {
  pt: `Ó meu bom Jesus,
perdoai-nos, livrai-nos do fogo do inferno,
levai as almas todas para o Céu,
e socorrei principalmente as que mais precisarem da vossa misericórdia. Amém.`,
  lat: `O mi Iesu,
dimitte nobis debita nostra,
libera nos ab igne inferni,
conduc in caelum omnes animas,
praesertim illas
quae misericordiae tuae maxime indigent. Amen.`
}

export const PELO_PAPA_E_PELO_CLERO: TextoBilingue = {
  pt: `Abençoai o Santo Padre, o Papa,
o nosso (Arce)Bispo (Dom) N. e todo o clero;
socorrei as nossas famílias e as famílias do mundo inteiro. Amém.`,
  lat: `Benedic Sanctum Patrem, Papam,
Episcopum nostrum N., et universum clerum;
subveni familiis nostris
et familiis totius mundi. Amen.`
}

export const JACULATORIA_SAGRADO_CORACAO: TextoBilingue = {
  pt: 'Ó Jesus, manso e humilde de coração, fazei o meu coração semelhante ao Vosso.',
  lat: 'Iesu, mitis et humilis Corde, fac cor meum secundum Cor Tuum.'
}

export const ROGAI_POR_NOS: TextoBilingue = {
  pt: 'Rogai por nós',
  lat: 'Ora pro nobis'
}

// Santos sorteados para a intercessão opcional ao fim de cada mistério
export const SANTOS_INTERCESSORES: string[] = [
  'São Bento',
  'São José',
  'Santa Maria Goretti',
  'Santa Teresinha do Menino Jesus',
  'Santo Antônio',
  'São Francisco de Assis',
  'São Padre Pio',
  'Santa Rita de Cássia',
  'São João Paulo II',
  'São Pio V',
  'São Pio X',
  'São Tomás de Aquino',
  'Santo Agostinho',
  'São Gregório Magno',
  'Santo Ambrósio',
  'Santa Mônica',
  'São Luís & Santa Zélia',
  'Santa Maria, Mãe de Deus (Mater Dei)',
  'São João Batista',
  'São Pedro',
  'São Paulo',
  'São Maximiliano Kolbe',
  'Santa Catarina de Sena',
  'Santa Joana d\'Arc',
  'São Carlo Acutis',
  'São Pier Giorgio Frassati',
  'Santa(s) Perpétua & Felicidade'
]
