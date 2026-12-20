// Transiciones de capítulo: pantalla negra con el avance de la historia y una escena animada
// hecha con las mismas láminas del juego (la misma sala en dos tiempos que se funden, con un paneo lento).
export interface Interlude {
  /** Láminas en orden: la segunda aparece fundiéndose sobre la primera (misma composición, otro tiempo). */
  shots: string[];
  /** Hacia dónde viaja la cámara: 'left' | 'right' | 'in'. */
  move: 'left' | 'right' | 'in';
  text: string[];
}

/** Uno por capítulo, en el orden de CHAPTERS. */
export const INTERLUDES: Interlude[] = [
  {
    shots: ['art/entrada-1920.webp'], move: 'right',
    text: [
      'Tandil, otoño de 1920. Al puesto de la sierra donde vive Elena Ríos llega una carta sin remitente: tres velas, un cuervo y una dirección.',
      'De su madre, Juana Calfún, le queda una nota con una sola advertencia: «No le des cuerda al reloj».',
      'Elena ensilla el zaino y sube el cerro bajo la lluvia, hacia la casa que en el pueblo llaman Belle Ombre.',
    ],
  },
  {
    shots: ['art/biblioteca-1920.webp', 'art/biblioteca-abandono.webp'], move: 'in',
    text: [
      'La llama dibujó un cuervo en la pared, y la biblioteca envejeció muchos años en un parpadeo.',
      'Belle Ombre no está embrujada: está quebrada. Por las grietas se ve lo que la casa va a ser.',
      'Elena volvió con algo de ese otro tiempo en la mano: un quinqué de bronce, seco, que alguien dejó para ella.',
    ],
  },
  {
    shots: ['art/corredor-1920.webp', 'art/corredor-abandono.webp'], move: 'left',
    text: [
      'Con el quinqué encendido, la casa le abre sus dos tiempos.',
      'Arriba, en el corredor de los retratos, una familia la mira desde un cuadro: Aurelio, Mercedes y una nena con una cinta celeste.',
      'Isabel murió en 1909. Dejó instrucciones escondidas, como hacen los chicos: en un dibujo, en un teatrito, en una canción.',
    ],
  },
  {
    shots: ['art/sotano-1920.webp', 'art/sotano-abandono.webp'], move: 'in',
    text: [
      'Sonó la caja de música, y en algún lugar de la casa Rosa gritó. Después, nada.',
      'Alguien en Belle Ombre sabe más de lo que dice. Y Juana, la madre de Elena, estuvo acá antes que ella.',
      'Debajo del salón hay un lugar que no figura en ningún plano. De ahí viene el tic-tac.',
    ],
  },
  {
    shots: ['art/reloj-sombras.webp'], move: 'in',
    text: [
      'Del otro lado del agua no hay casa: hay papel y tinta.',
      'El Reloj de Sombras retiene la tarde en que murió Isabel, y lo que lo cuida tiene la voz de Don Aurelio.',
      'Elena lleva en el bolso la pieza que escondió su madre. Falta poco para el amanecer.',
    ],
  },
];
