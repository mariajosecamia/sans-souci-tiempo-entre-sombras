// Mapa de pistas: cada misterio de la casa junta sus pistas a medida que Elena las encuentra.
// Se muestra en el diario (pestaña "Pistas" y marcas en el mapa) y dentro de cada acertijo ("Lo que sé").
import type { GameState, PuzzleId } from '../systems/types';
import { has, flag } from '../systems/state';

export interface Clue {
  id: string;
  /** Lo que Elena sabe, escrito por ella. */
  text: string;
  /** Dónde se consigue: se muestra, borroso, mientras falta. */
  where: string;
  /** Sala donde se encuentra (para marcarla en el mapa). */
  room: string;
  found: (s: GameState) => boolean;
  /** Pista extra (una placa de la cámara): no cuenta en el total y sólo aparece cuando se encuentra. */
  extra?: boolean;
}

export interface Mystery {
  id: string;
  title: string;
  puzzle?: PuzzleId;
  /** Cuándo aparece en el tablero. */
  shown: (s: GameState) => boolean;
  solved: (s: GameState) => boolean;
  clues: Clue[];
}

const dibujo = (s: GameState) => s.docs.includes('dibujo_isabel') || s.notes.includes('dibujo');

export const MYSTERIES: Mystery[] = [
  {
    id: 'fractura', title: 'La casa que cambia de tiempo',
    shown: (s) => flag(s, 'anomaly1'), solved: (s) => flag(s, 'quinqueLit'),
    clues: [
      { id: 'anomalia', room: 'biblioteca', text: 'La vela en el candelabro de la biblioteca me mostró la casa abandonada, dentro de muchos años.', where: 'La biblioteca, con luz', found: (s) => flag(s, 'anomaly1') },
      { id: 'quinque', room: 'biblioteca', text: 'Me traje un quinqué del otro tiempo. Está seco: le falta querosén.', where: 'La biblioteca abandonada', found: (s) => flag(s, 'tookQuinque') },
      { id: 'querosen', room: 'invernadero', text: 'Hay una lata de querosén en el invernadero, junto a la maceta grande.', where: 'Donde trabaja Anselmo', found: (s) => flag(s, 'tookKerosene') || flag(s, 'askedKerosene') },
      { id: 'fuego', room: 'salon', text: 'Con querosén y fósforos, el quinqué encendido me deja pasar al abandono: aparece el botón "Ver el abandono", abajo a la derecha.', where: 'Combinar en el estuche', found: (s) => flag(s, 'quinqueLit') },
    ],
  },
  {
    id: 'reloj', title: 'El reloj de pie del hall', puzzle: 'clock',
    shown: (s) => flag(s, 'clockStuck') || flag(s, 'tookDiary') || flag(s, 'clockOiled'), solved: (s) => flag(s, 'clockOpen'),
    clues: [
      { id: 'hora', room: 'biblioteca', text: 'Isabel murió a las cuatro menos veinte. Aurelio detuvo el reloj del hall a esa hora.', where: 'Un diario escondido en la biblioteca, en el otro tiempo', found: (s) => s.notes.includes('hora') || s.docs.includes('diario_aurelio') },
      { id: 'trabado', room: 'hall', text: 'Las agujas están trabadas, duras como clavos. Necesitan aceite.', where: 'El reloj mismo', found: (s) => flag(s, 'clockStuck') || flag(s, 'clockOiled') },
      { id: 'aceitera', room: 'jardin', text: 'Anselmo dejó una aceitera de pico largo sobre los trapos de la carretilla.', where: 'El jardín', found: (s) => flag(s, 'tookOil') },
      { id: 'placa', room: 'hall', extra: true, text: 'En una placa, el reloj anda y marca las cuatro menos veinte. Una niña lo mira.', where: 'Una foto del reloj', found: (s) => s.docs.includes('placa_reloj') },
    ],
  },
  {
    id: 'arriba', title: 'La puerta del rellano',
    shown: (s) => s.notes.includes('puerta_trabada'), solved: (s) => s.visited.includes('corredor'),
    clues: [
      { id: 'hinchada', room: 'hall', text: 'En 1920 la puerta de arriba está hinchada de humedad y no cede.', where: 'La escalera del hall', found: (s) => s.notes.includes('puerta_trabada') || s.visited.includes('corredor') },
      { id: 'caida', room: 'hall', text: 'En el abandono esa puerta ya se cayó. Con el quinqué encendido puedo subir por ahí.', where: 'La escalera, en el otro tiempo', found: (s) => flag(s, 'quinqueLit') },
    ],
  },
  {
    id: 'teatro', title: 'El teatro de sombras de Isabel', puzzle: 'theatre',
    shown: (s) => s.visited.includes('infantil'), solved: (s) => flag(s, 'theatreSolved'),
    clues: [
      { id: 'pantalla', room: 'infantil', text: 'El teatrito necesita una luz detrás de la pantalla. Cinco figuras: sol, luna, cuervo, llave y casa.', where: 'El cuarto de Isabel', found: (s) => flag(s, 'sawTheatre') || flag(s, 'theatreSolved') },
      { id: 'dibujo', room: 'infantil', text: 'Isabel dibujó "lo que papá esconde": luna arriba, cuervo en el medio, llave abajo.', where: 'Detrás del papel tapiz, en el abandono', found: dibujo },
      { id: 'vela', room: 'hall', text: 'La vela de la biblioteca volvió a mi estuche, apagada. Con los fósforos la enciendo de nuevo.', where: 'El estuche', found: (s) => (has(s, 'vela') || has(s, 'vela_encendida') || flag(s, 'theatreSolved')) && has(s, 'fosforos') },
      { id: 'placa', room: 'infantil', extra: true, text: 'En una placa, la pantalla del teatrito muestra tres sombras: luna arriba, pájaro en el medio, llave abajo.', where: 'Una foto del teatrito', found: (s) => s.docs.includes('placa_teatro') },
    ],
  },
  {
    id: 'cajon', title: 'El cajón de los discos', puzzle: 'symbols',
    shown: (s) => flag(s, 'sawDrawer') || flag(s, 'theatreSolved'), solved: (s) => flag(s, 'drawerOpen'),
    clues: [
      { id: 'discos', room: 'estudio', text: 'En el escritorio de Aurelio hay tres discos de bronce con seis símbolos cada uno.', where: 'El estudio', found: (s) => flag(s, 'sawDrawer') || flag(s, 'drawerOpen') },
      { id: 'sombras', room: 'infantil', text: 'Las sombras del teatrito formaron el escritorio del estudio con el cajón abierto: luna, cuervo, llave.', where: 'El teatro de sombras, resuelto', found: (s) => flag(s, 'theatreSolved') },
    ],
  },
  {
    id: 'caja', title: 'La caja de música', shown: (s) => flag(s, 'drawerOpen'), solved: (s) => flag(s, 'musicboxPlayed'),
    clues: [
      { id: 'mariposa', room: 'estudio', text: 'En el cajón había una llavecita dorada con forma de mariposa.', where: 'El cajón de los discos', found: (s) => flag(s, 'drawerOpen') },
      { id: 'comoda', room: 'infantil', text: 'Sobre la cómoda del cuarto de Isabel hay una caja de música sin llave de cuerda.', where: 'El cuarto de Isabel, en 1920', found: (s) => s.visited.includes('infantil') },
    ],
  },
  {
    id: 'piano', title: 'La entrada que canta', puzzle: 'piano',
    shown: (s) => flag(s, 'musicboxPlayed') || s.notes.includes('plano'), solved: (s) => flag(s, 'panelOpen'),
    clues: [
      { id: 'plano', room: 'estudio', text: 'En el plano de la casa, una flecha va de la chimenea del salón a una sala bajo tierra: "La entrada canta".', where: 'Un plano enmarcado en el estudio', found: (s) => s.notes.includes('plano') },
      { id: 'melodia', room: 'infantil', text: 'La caja de música tocó cuatro notas: MI, DO, RE, SOL.', where: 'La caja de música de Isabel', found: (s) => s.docs.includes('melodia') },
      { id: 'pleyel', room: 'salon', text: 'El piano del salón está junto a esa chimenea, perfectamente afinado.', where: 'El salón', found: (s) => s.visited.includes('salon') },
      { id: 'placa', room: 'salon', extra: true, text: 'En una placa, alguien escribió en cuatro teclas del piano: MI, DO, RE, SOL. "Para que se abra."', where: 'Una foto del piano', found: (s) => s.docs.includes('placa_piano') },
    ],
  },
  {
    id: 'archivo', title: 'El archivo del sótano', shown: (s) => flag(s, 'panelOpen') || flag(s, 'sawArchive'), solved: (s) => flag(s, 'archivoOpen'),
    clues: [
      { id: 'candado', room: 'sotano', text: 'El archivo de 1909 tiene candado. La llave la tiene Anselmo.', where: 'El sótano', found: (s) => flag(s, 'sawArchive') || flag(s, 'anselmoTrust') },
      { id: 'cinta', room: 'infantil', text: 'La cinta celeste de Isabel. Anselmo se la ataba; quizás confíe en mí si la ve.', where: 'El doble fondo de la caja de música', found: (s) => has(s, 'cinta') || flag(s, 'anselmoTrust') },
    ],
  },
  {
    id: 'rosa', title: 'Dónde está Rosa', shown: (s) => flag(s, 'rosaGone'), solved: (s) => flag(s, 'enteredVoid'),
    clues: [
      { id: 'tictac', room: 'sotano', text: 'En el sótano, detrás de la pared del fondo, suena un tic-tac lento.', where: 'El sótano', found: (s) => s.visited.includes('sotano') },
      { id: 'reflejo', room: 'sotano', text: 'En el sótano abandonado, el agua refleja una puerta que no está en la pared.', where: 'El sótano, en el otro tiempo', found: (s) => flag(s, 'sawReflection') || flag(s, 'enteredVoid') },
      { id: 'pieza', room: 'sotano', text: 'Mamá escondió una pieza del reloj en el archivo. Sin ella no tiene sentido cruzar.', where: 'El archivo del sótano', found: (s) => has(s, 'engranaje') || flag(s, 'enteredVoid') },
      { id: 'placa', room: 'sotano', extra: true, text: 'En una placa, la pared del sótano tiene una puerta con una esfera de reloj. Le falta una rueda dentada.', where: 'Una foto de la pared', found: (s) => s.docs.includes('placa_pared') },
    ],
  },
];

/** Ids "misterio:pista" de todas las pistas encontradas. */
export function foundClues(s: GameState): string[] {
  const out: string[] = [];
  for (const m of MYSTERIES) for (const c of m.clues) if (c.found(s)) out.push(`${m.id}:${c.id}`);
  return out;
}

export function mysteryOfPuzzle(id: PuzzleId): Mystery | undefined {
  return MYSTERIES.find((m) => m.puzzle === id);
}
