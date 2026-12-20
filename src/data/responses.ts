// Respuestas propias de Elena cuando usa un objeto donde no corresponde: le dicen al jugador "no ahí",
// sin sonar a error del juego. Primero se busca por persona u objeto de la sala, después por objeto del estuche.

/** [persona o punto caliente][objeto del estuche] → lo que pasa. */
export const ON_SPOT: Record<string, Record<string, string>> = {
  anselmo: {
    carta_anonima: 'Anselmo mira las tres velas y el cuervo. "Yo no escribo cartas, señorita." No me devuelve la mirada.',
    nota_jeanne: 'Anselmo reconoce la letra antes de leerla. Se saca el sombrero y no dice nada.',
    diario_aurelio: '"Eso es del señor. Guárdelo, que no lo vea la señora."',
    dibujo_isabel: 'Anselmo mira el dibujo mucho rato. "Siempre dibujaba pájaros. La Juana le enseñó."',
    camara: 'Anselmo levanta la mano delante de la cara. "A mí no, señorita. Ya tengo bastante con los retratos de arriba."',
    quinque: '"Ese quinqué estaba en la biblioteca hace años. ¿De dónde lo sacó?"',
  },
  mercedes: {
    carta_anonima: 'Doña Mercedes acaricia el dibujo del cuervo. "Qué lindo. Isabel dibujaba cuervos así."',
    nota_jeanne: 'Le muestro la nota. La señora la mira sin leerla: "Qué letra prolija. Como la de la niñera."',
    dibujo_isabel: 'La señora sonríe como si Isabel estuviera en el cuarto de al lado. "Decile que baje, que se enfría el té."',
    diario_aurelio: 'Mejor no. No quiero que lea lo que escribió su marido.',
    cinta: '"¡La cinta! Isabel la pierde siempre." La señora la mira y después se olvida de que la vio.',
    camara: 'La señora se acomoda el pelo para la foto. Después se olvida de que la saqué.',
  },
  rosa: {
    carta_anonima: 'Rosa se persigna al ver el cuervo. "Eso no lo traiga adentro, señorita."',
    nota_jeanne: 'Rosa no sabe leer de corrido. Me pide que se la lea y después dice que no, que mejor no.',
    dibujo_isabel: '"Es la nena. La de arriba." Rosa vuelve al marco que estaba limpiando, más rápido.',
    camara: 'Rosa se tapa la cara con el plumero y se ríe. "¡No, que estoy de delantal!"',
  },
  chimenea: { vela: 'Podría prenderla en el fuego, pero tengo fósforos: no hace falta quemarme.', vela_encendida: 'La chimenea ya tiene su fuego.' },
  chimenea_hall: { vela_encendida: 'Esta chimenea está apagada y así está bien.', fosforos: 'No hay leña. Y no vine a calentarme.' },
  reloj_pie: { llave_estudio: 'La llave del estudio estaba adentro del reloj. No sirve para darle cuerda.', engranaje: 'Esta pieza es de un reloj más grande. Mucho más grande.' },
  piano: { aceitera: 'El piano está perfectamente afinado. No pienso tocarle nada.' },
  fuente: { querosen: 'No voy a ensuciar la fuente.', aceitera: 'La fuente no chirría.' },
};

/** Respuesta por objeto, en cualquier lugar. */
export const ON_ANY: Record<string, string> = {
  vela: 'Una vela apagada no sirve de mucho. Primero tendría que encenderla.',
  vela_encendida: 'La llama tiembla, pero acá no hay nada que alumbrar.',
  fosforos: 'No voy a prender fuego a nada que no sea una mecha.',
  aceitera: 'No chirría. No hace falta aceite ahí.',
  querosen: 'No es momento de andar regando querosén.',
  quinque: 'El quinqué está seco. Así no alumbra nada.',
  quinque_cargado: 'Todavía no está encendido.',
  quinque_encendido: 'La luz gris verdosa tiembla sobre eso, pero nada cambia.',
  llave_biblioteca: 'La llave no entra. Es de una puerta doble.',
  llave_estudio: 'Es una llave larga, de puerta. Esto no tiene cerradura.',
  llave_caja: 'Es una llavecita de cuerda, para algo chico y delicado.',
  llave_archivo: 'Es la llave de un candado. Acá no hay candado.',
  engranaje: 'Es una pieza de reloj. No de cualquier reloj.',
  cinta: 'La cinta no tiene nada que ver con esto.',
  dibujo_isabel: 'Comparo el dibujo con lo que tengo enfrente. No se parecen.',
  diario_aurelio: 'Hojeo el diario buscando algo sobre esto. Nada.',
  carta_anonima: 'Vuelvo a mirar la carta. Tres velas, un cuervo. Acá no hay nada de eso.',
  nota_jeanne: 'La nota de mamá no habla de esto.',
};

/** Con una persona y un objeto sin respuesta propia. */
export const ON_PERSON = 'No creo que le interese.';

/** Placas que guardan otra cosa: la cámara de Elena ve, en algunos lugares, lo que la casa esconde.
 *  Son pistas extra (opcionales): la primera foto en cada lugar revela una placa que queda en el diario. */
export const PLATES: Record<string, { doc: string; line: string }> = {
  reloj_pie: { doc: 'placa_reloj', line: 'Click. En el visor, por un instante, el péndulo se mueve.' },
  teatro: { doc: 'placa_teatro', line: 'Click. En el visor, la pantalla de papel está encendida, aunque acá no hay ninguna luz.' },
  piano: { doc: 'placa_piano', line: 'Click. En el visor hay una mano chiquita sobre las teclas. Bajo la cámara y no hay nadie.' },
  pared_fondo: { doc: 'placa_pared', line: 'Click. En el visor, la pared tiene una puerta. Con los ojos, no.' },
  retrato_familiar: { doc: 'placa_retrato', line: 'Click. En el visor, el borde doblado del cuadro está desplegado. Hay alguien ahí.' },
};
