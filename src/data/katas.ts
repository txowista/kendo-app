import type { EtiquetteStep, KendoKata } from '../types';

export const KATA_COMMON_PROTOCOL: {
  opening: EtiquetteStep[];
  betweenKatas: string;
  closing: EtiquetteStep[];
} = {
  opening: [
    {
      title: '1. Zarei inicial en Shimoza (si se inicia con saludo sentado)',
      command: 'Seiza · Zarei',
      kana: 'ざれい',
      detail:
        'Uchidachi y Shidachi frente a frente a 3 pasos. Se sientan en Seiza, colocan los bokutō a su derecha (Shidachi lleva Tachi fuera y Kodachi dentro) y hacen Zarei. Shidachi inicia el saludo y espera a que Uchidachi suba primero.',
    },
    {
      title: '2. Colocación (9 pasos) y dejar el Kodachi',
      command: 'Sage-tō',
      kana: 'さげとう',
      detail:
        'Se colocan a 9 pasos en Sage-tō. Shidachi da ~5 pasos atrás en diagonal hacia el lado contrario al Kamiza, apoya la rodilla derecha y deja el Kodachi con el filo hacia dentro.',
    },
    {
      title: '3. Saludo de pie (Ritsurei)',
      command: 'Shōmen ni rei · Otagai ni rei',
      kana: 'りつれい',
      detail:
        'Saludo de 30° al Shōmen/Kamiza (mirada al suelo) y luego saludo de 15° entre ambos (mirándose a los ojos).',
    },
    {
      title: '4. Tai-tō, 3 pasos, Nukitō y Sonkyo',
      command: 'Tai-tō · Sonkyo',
      kana: 'そんきょ',
      detail:
        'Pasan el bokutō a la cadera izquierda (Tai-tō, pulgar izquierdo en la tsuba), dan 3 pasos grandes desde el pie derecho y desenvainan al bajar a Sonkyo sin pausar en chūdan. Las puntas cruzan ~5 cm (Shokujin-no-ma). Al levantarse a Chūdan quedan en Kōjin-no-ma (Issoku-ittō-no-maai).',
    },
  ],
  betweenKatas:
    'Al terminar cada kata (Tachi 1–6 y Kodachi 1–2): hacen Kamae-o-toku (bajan el kensen hacia la izquierda y abajo, 3–6 cm por debajo de la rodilla izquierda del rival), dan 5 pasos pequeños atrás en ayumi-ashi, y vuelven a asumir el kamae inicial de la siguiente kata.',
  closing: [
    {
      title: 'Al terminar Tachi Nanahonme (kata 7)',
      detail:
        'Desde el centro bajan a Sonkyo, envainan (Osametō) en la cadera izquierda, se levantan, dan 5 pasos atrás, pasan el bokutō a la mano derecha (Sage-tō) y saludan a 15° (Ritsurei).',
    },
    {
      title: 'Cambio a Kodachi (para Katas 8–10)',
      detail:
        'Uchidachi espera en Sonkyo; Shidachi retrocede a dejar el Tachi (por fuera) y coge el Kodachi, regresa, saludan 15°, pasan a Tai-tō, dan 3 pasos y hacen Sonkyo (Shidachi con la mano izquierda en la cadera).',
    },
    {
      title: 'Cierre final tras Kodachi Sanbonme (kata 10)',
      detail:
        'Sonkyo, Osametō, 5 pasos atrás, Sage-tō, saludo mutuo (15°) y saludo al Shōmen (30°). Shidachi recoge su Tachi y ambos salen tras el Zarei final en Shimoza si corresponde.',
    },
  ],
};

export const KENDO_KATAS: KendoKata[] = [
  {
    id: 'tachi-1',
    number: 1,
    group: 'tachi',
    image: './images/kata-1-ipponme.webp',
    sequenceImage: './images/kata-1-sequence.webp',
    japaneseName: 'Tachi Ipponme (一本目)',
    titleEs: 'Primera Kata · Jōdan contra Jōdan',
    uchidachiKamae: 'Morote Hidari-jōdan (pie izquierdo delante)',
    shidachiKamae: 'Morote Migi-jōdan (pie derecho delante)',
    summary:
      'Uchidachi ataca Men con todo su cuerpo; Shidachi esquiva atrás (Men-nuki-men) y contraataca Men.',
    keyLesson:
      'Enseña Gi (rectitud y decisión) y Sen (iniciativa sin vacilación) con un golpe grande y decisivo.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Guardia y entrada al maai',
        uchidachi:
          'Adopta Morote Hidari-jōdan (pie izquierdo delante, punta hacia atrás-derecha ~45°). Avanza 3 pasos grandes en ayumi-ashi empezando con el izquierdo.',
        shidachi:
          'Adopta Morote Migi-jōdan (pie derecho delante, punta recta atrás ~45°). Avanza 3 pasos grandes empezando con el derecho hasta Issoku-ittō-no-maai.',
      },
      {
        stepNumber: 2,
        phase: 'Ataque y contraataque (Men-nuki-men)',
        uchidachi:
          'Elige el momento, entra con el pie derecho y corta Shōmen con fuerza pasando hasta por debajo de Gedan.',
        shidachi:
          'Retrocede ligeramente en okuri-ashi (pie izquierdo primero) recogiendo las manos para esquivar el corte (Nuki) y, sin pausa, entra con el pie derecho cortando Shōmen.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
        keyPoint: 'No te pares al esquivar: el retroceso carga el paso adelante.',
      },
      {
        stepNumber: 3,
        phase: 'Zanshin',
        uchidachi:
          'Con la punta aún baja e inclinado ligeramente, retrocede medio paso y luego otro medio paso en okuri-ashi.',
        shidachi:
          'Baja el kensen apuntando al entrecejo de Uchidachi y, cuando este retrocede el segundo medio paso, adelanta el pie izquierdo subiendo a Hidari-jōdan para mostrar Zanshin.',
      },
      {
        stepNumber: 4,
        phase: 'Vuelta al centro y cierre',
        uchidachi:
          'Confirma el Zanshin, se endereza y vuelve a Chūdan al ritmo de Shidachi.',
        shidachi:
          'Retrocede empezando con el pie izquierdo mientras ambos recuperan Chūdan-no-kamae en el centro.',
      },
      {
        stepNumber: 5,
        phase: 'Kamae-o-toku',
        uchidachi: 'Baja la punta y da 5 pasos pequeños atrás en ayumi-ashi.',
        shidachi:
          'Baja la punta y da 5 pasos pequeños atrás. Ambos vuelven a Chūdan.',
      },
    ],
    commonMistakes: [
      'En Morote Migi-jōdan (Shidachi), dejar caer la punta del bokutō hacia delante o cruzar los brazos delante de los ojos.',
      'Pararse entre el paso atrás del Nuki y la entrada al Men.',
      'Olvidar apuntar al entrecejo antes de subir a Hidari-jōdan en el Zanshin.',
    ],
    quiz: [
      {
        id: 't1-q1',
        question: 'En la Kata 1, ¿con qué kamae empieza Shidachi (tú)?',
        options: [
          'Morote Migi-jōdan (pie derecho delante)',
          'Morote Hidari-jōdan (pie izquierdo delante)',
          'Chūdan-no-kamae',
          'Gedan-no-kamae',
        ],
        correctIndex: 0,
        explanation:
          'Uchidachi empieza en Hidari-jōdan (pie izquierdo delante) y Shidachi en Migi-jōdan (pie derecho delante).',
      },
      {
        id: 't1-q2',
        question: '¿Cómo responde Shidachi al ataque Shōmen de Uchidachi?',
        options: [
          'Esquiva atrás recogiendo manos (Nuki) y contraataca Shōmen',
          'Desvía en Suriage y ataca Kote',
          'Entra en Aiuchi al mismo tiempo',
          'Esquiva a la derecha y corta Dō',
        ],
        correctIndex: 0,
        explanation:
          'Es la técnica básica de Men-nuki-men: esquiva en okuri-ashi atrás y entra al instante a Shōmen.',
      },
      {
        id: 't1-q3',
        question: '¿Qué kamae adopta Shidachi para mostrar Zanshin al final?',
        options: [
          'Hidari-jōdan (adelantando el pie izquierdo)',
          'Waki-gamae',
          'Gedan-no-kamae',
          'Permanece agachado en Sonkyo',
        ],
        correctIndex: 0,
        explanation:
          'Primero apunta al entrecejo y luego adelanta el pie izquierdo subiendo a Morote Hidari-jōdan.',
      },
    ],
  },
  {
    id: 'tachi-2',
    number: 2,
    group: 'tachi',
    image: './images/kata-2-nihonme.webp',
    sequenceImage: './images/kata-2-sequence.webp',
    japaneseName: 'Tachi Nihonme (二本目)',
    titleEs: 'Segunda Kata · Kote contra Kote',
    uchidachiKamae: 'Chūdan-no-kamae',
    shidachiKamae: 'Chūdan-no-kamae',
    summary:
      'Uchidachi ataca Migi-kote; Shidachi esquiva en diagonal atrás-izquierda abriendo un semicírculo abajo y contraataca Migi-kote.',
    keyLesson:
      'Enseña Jin (benevolencia): pudiendo matar, Shidachi golpea el Kote (la muñeca) para perdonarle la vida.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada desde Chūdan',
        uchidachi:
          'En Chūdan, avanza 3 pasos grandes en ayumi-ashi empezando con el pie derecho.',
        shidachi:
          'En Chūdan, avanza 3 pasos grandes en ayumi-ashi empezando con el pie derecho hasta el maai.',
      },
      {
        stepNumber: 2,
        phase: 'Ataque Kote y Kote-nuki-kote',
        uchidachi:
          'Ataca el Migi-kote de Shidachi en ataque amplio en okuri-ashi, bajando la punta justo debajo de la altura del kote.',
        shidachi:
          'Retrocede atrás-izquierda en okuri-ashi (izquierdo primero), baja la punta dibujando un semicírculo por debajo del bokutō de Uchidachi (Nuki), sube el bokutō hasta ver el kote rival entre los brazos y entra grande con el pie derecho cortando verticalmente el Migi-kote.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
        keyPoint: 'El corte de Kote es vertical (no diagonal) y con movimiento continuo.',
      },
      {
        stepNumber: 3,
        phase: 'Zanshin y retorno',
        uchidachi:
          'Pasa la punta por debajo de la de Shidachi en señal de sumisión y vuelve al centro empezando con el pie izquierdo.',
        shidachi:
          'Mantiene Zanshin sin gesto exagerado y vuelve al centro empezando con el pie derecho hasta Chūdan.',
      },
      {
        stepNumber: 4,
        phase: 'Kamae-o-toku',
        uchidachi: 'Baja la punta y da 5 pasos pequeños atrás.',
        shidachi: 'Baja la punta y da 5 pasos pequeños atrás hasta Chūdan.',
      },
    ],
    commonMistakes: [
      'Cortar el Kote en diagonal en vez de hacerlo vertical.',
      'Mover solo los brazos al hacer el semicírculo abajo en lugar de retroceder con el pie izquierdo en okuri-ashi.',
      'Olvidar que Uchidachi pasa la punta por debajo de la de Shidachi al volver a Chūdan.',
    ],
    quiz: [
      {
        id: 't2-q1',
        question: '¿En qué kamae empiezan ambos la Kata 2?',
        options: [
          'Chūdan-no-kamae los dos',
          'Gedan-no-kamae los dos',
          'Uchidachi Jōdan y Shidachi Chūdan',
          'Hassō y Waki-gamae',
        ],
        correctIndex: 0,
        explanation: 'En Nihonme ambos salen y entran en Chūdan-no-kamae.',
      },
      {
        id: 't2-q2',
        question: '¿Hacia dónde esquiva Shidachi el ataque de Kote?',
        options: [
          'Atrás e izquierda en okuri-ashi, bajando el kensen en semicírculo',
          'Dando un paso adelante-derecha',
          'Subiendo a Hidari-jōdan sin mover los pies',
          'Haciendo Suriage con el lado derecho',
        ],
        correctIndex: 0,
        explanation:
          'Shidachi sale atrás-izquierda desde el pie izquierdo dibujando un semicírculo bajo el ataque rival.',
      },
      {
        id: 't2-q3',
        question: '¿Qué virtud simboliza Nihonme?',
        options: [
          'Jin (benevolencia): neutralizar el Kote sin matar',
          'Yū (coraje)',
          'Gi (rectitud)',
          'Aiuchi (golpe simultáneo)',
        ],
        correctIndex: 0,
        explanation: 'Golpear la muñeca (Kote) desarma sin quitar la vida.',
      },
    ],
  },
  {
    id: 'tachi-3',
    number: 3,
    group: 'tachi',
    image: './images/kamae-gedan.webp',
    sequenceImage: './images/kata-3-sequence.webp',
    japaneseName: 'Tachi Sanbonme (三本目)',
    titleEs: 'Tercera Kata · Tsuki y Kuraizume',
    uchidachiKamae: 'Gedan-no-kamae',
    shidachiKamae: 'Gedan-no-kamae',
    summary:
      'Desde Gedan suben a Chūdan. Uchidachi hace Tsuki al plexo; Shidachi debilita (Nayashi) y devuelve Tsuki al pecho, dominando sin herir.',
    keyLesson:
      'Enseña Yū (coraje) y Kuraizume: vencer por superioridad de espíritu y postura sin necesidad de rematar.',
    steps: [
      {
        stepNumber: 1,
        phase: 'De Gedan a Chūdan',
        uchidachi: 'Sale en Gedan, avanza 3 pasos grandes (pie derecho primero) y sube a Chūdan.',
        shidachi: 'Sale en Gedan, avanza 3 pasos grandes (pie derecho primero) y sube a Chūdan.',
      },
      {
        stepNumber: 2,
        phase: 'Tsuki y Nayashi-tsuki',
        uchidachi:
          'Lanza Tsuki al plexo solar (Suigetsu) de Shidachi en okuri-ashi, con el filo ligeramente a la derecha. Luego retira el pie derecho y desvía el contraataque por debajo hacia su izquierda.',
        shidachi:
          'Da un paso grande atrás (pie izquierdo) desviando la punta con el shinogi izquierdo (omote) para debilitar la estocada (Nayashi), e inmediatamente responde con Tsuki al pecho de Uchidachi (filo abajo).',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 3,
        phase: 'Presión (Kuraizume)',
        uchidachi:
          'Retrocede con el pie izquierdo y cambia al otro lado (Migi-shizentai) para contener de nuevo la punta hacia la garganta.',
        shidachi:
          'Sin bajar los brazos ni clavar, presiona con un paso del pie izquierdo hacia delante dominando el centro (Kuraizume).',
      },
      {
        stepNumber: 4,
        phase: 'Retirada y persecución',
        uchidachi: 'Baja la espada a la derecha-abajo en señal de derrota y retrocede 3 pasos (izquierdo primero).',
        shidachi: 'Persigue con 3 pasos pequeños (derecho primero) subiendo gradualmente la punta al entrecejo de Uchidachi.',
      },
      {
        stepNumber: 5,
        phase: 'Retorno al centro y cierre',
        uchidachi: 'Confirma Zanshin, vuelve a Chūdan y avanza 3 pasos al centro tras el 3.º paso de Shidachi.',
        shidachi: 'Retrocede 5 pasos (izquierdo primero) y ambos vuelven a Chūdan. Kamae-o-toku y 5 pasos atrás.',
      },
    ],
    commonMistakes: [
      'Golpear fuerte el bokutō como un Harai en lugar de deslizar suavemente en Nayashi.',
      'Pisar con ruido (stomp) al ejecutar los Tsuki o la presión.',
    ],
    quiz: [
      {
        id: 't3-q1',
        question: '¿Desde qué kamae parten ambos en Tachi Sanbonme?',
        options: ['Gedan-no-kamae', 'Chūdan-no-kamae', 'Jōdan-no-kamae', 'Hassō-no-kamae'],
        correctIndex: 0,
        explanation: 'Ambos salen en Gedan-no-kamae y suben a Chūdan al llegar al maai.',
      },
      {
        id: 't3-q2',
        question: '¿Qué ataque realiza Uchidachi en la Kata 3?',
        options: ['Tsuki (estocada al plexo)', 'Shōmen', 'Migi-kote', 'Migi-dō'],
        correctIndex: 0,
        explanation: 'Sanbonme trabaja las estocadas (Tsuki) y el control del centro.',
      },
    ],
  },
  {
    id: 'tachi-4',
    number: 4,
    group: 'tachi',
    image: './images/kamae-hasso-waki.webp',
    sequenceImage: './images/kata-4-sequence.webp',
    japaneseName: 'Tachi Yonhonme (四本目)',
    titleEs: 'Cuarta Kata · Hassō contra Waki-gamae',
    uchidachiKamae: 'Hassō-no-kamae',
    shidachiKamae: 'Waki-gamae',
    summary:
      'Choque simultáneo (Aiuchi / Kirimusubi), paso a Chūdan, Tsuki de Uchidachi al pecho derecho y gran Maki-kaeshi-men de Shidachi.',
    keyLesson:
      'Relaciona los kamae clásicos (madera vs metal) con el control en Tsuba-zeriai y la rotación Maki-kaeshi.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada desde Hassō y Waki-gamae',
        uchidachi: 'En Hassō-no-kamae (puño izquierdo al pecho, tsuba a un puño a la derecha de la boca), avanza 3 pasos pequeños (pie izquierdo primero).',
        shidachi: 'En Waki-gamae (mano derecha en cadera derecha escondiendo el largo del arma), avanza 3 pasos pequeños (pie izquierdo primero).',
      },
      {
        stepNumber: 2,
        phase: 'Aiuchi (Kirimusubi)',
        uchidachi: 'Pasa a Hidari-jōdan y corta Shōmen con el pie derecho cruzando hojas a la altura de la cabeza.',
        shidachi: 'Pasa sin pausa a Hidari-jōdan y corta simultáneamente (Aiuchi) cruzando hojas con Uchidachi.',
        keyPoint: 'Apunta a la altura de la nariz/rostro para entrar al maai correcto.',
      },
      {
        stepNumber: 3,
        phase: 'Tsuki al pecho derecho y Maki-kaeshi-men',
        uchidachi: 'Baja a Chūdan rozando los shinogi y lanza Tsuki al pecho derecho de Shidachi (filo a la derecha).',
        shidachi: 'Baja a Chūdan, da un paso adelante-izquierda (pie izquierdo delante), envuelve la espada rival en un gran Maki-kaeshi pasando la mano izquierda sobre la cabeza y corta Shōmen.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 4,
        phase: 'Retorno y Kamae-o-toku',
        uchidachi: 'Vuelve al centro (izquierdo primero) a Chūdan.',
        shidachi: 'Muestra Zanshin en postura y vuelve al centro (derecho primero) a Chūdan. Luego Kamae-o-toku y 5 pasos atrás.',
      },
    ],
    commonMistakes: [
      'En Waki-gamae, dejar que la hoja asome por delante del cuerpo.',
      'No completar el giro de Maki-kaeshi con la mano izquierda alta sobre la cabeza.',
    ],
    quiz: [
      {
        id: 't4-q1',
        question: '¿Qué kamae iniciales se enfrentan en la Kata 4?',
        options: [
          'Uchidachi en Hassō-no-kamae y Shidachi en Waki-gamae',
          'Uchidachi en Jōdan y Shidachi en Chūdan',
          'Ambos en Gedan-no-kamae',
          'Uchidachi en Chūdan y Shidachi en Gedan',
        ],
        correctIndex: 0,
        explanation: 'Hassō (madera) frente a Waki-gamae (metal) es la seña de identidad de Yonhonme.',
      },
      {
        id: 't4-q2',
        question: 'Tras el Aiuchi, ¿cómo responde Shidachi al Tsuki al pecho derecho?',
        options: [
          'Maki-kaeshi-men (envuelve girando arriba y corta Shōmen)',
          'Kote-nuki-kote',
          'Suriage-kote',
          'Nuki-dō',
        ],
        correctIndex: 0,
        explanation: 'Shidachi desplaza a la izquierda y ejecuta un gran Maki-kaeshi seguido de Shōmen.',
      },
    ],
  },
  {
    id: 'tachi-5',
    number: 5,
    group: 'tachi',
    image: './images/kamae-jodan.webp',
    sequenceImage: './images/kata-5-sequence.webp',
    japaneseName: 'Tachi Gohonme (五本目)',
    titleEs: 'Quinta Kata · Men-suriage-men',
    uchidachiKamae: 'Morote Hidari-jōdan',
    shidachiKamae: 'Chūdan-no-kamae (punta al puño izquierdo rival)',
    summary:
      'Uchidachi corta Men hasta la barbilla; Shidachi retrocede barriendo hacia arriba con el shinogi izquierdo (Suriage) y corta Shōmen.',
    keyLesson:
      'Fuego (Jōdan) controlado por Agua (Chūdan) mediante un Suriage fluido que no deja caer la punta atrás.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada al maai',
        uchidachi: 'En Hidari-jōdan, avanza 3 pasos grandes (izquierdo primero).',
        shidachi: 'En Chūdan (punta al puño izquierdo rival, filo abajo), avanza 3 pasos grandes (derecho primero).',
      },
      {
        stepNumber: 2,
        phase: 'Men-suriage-men',
        uchidachi: 'Entra con el pie derecho cortando Shōmen rápido y fuerte solo hasta la altura de la barbilla.',
        shidachi: 'Retrocede en okuri-ashi (izquierdo primero) barriendo arriba en arco con el shinogi izquierdo (Suriage) sin bajar la punta de la horizontal y entra con el derecho cortando Shōmen.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 3,
        phase: 'Zanshin en Jōdan',
        uchidachi: 'Mantiene la postura hasta confirmar el Zanshin de Shidachi.',
        shidachi: 'Tras una pausa, retrocede (derecho primero) bajando la punta al rostro y sube a Hidari-jōdan para mostrar Zanshin.',
      },
      {
        stepNumber: 4,
        phase: 'Retorno y cierre',
        uchidachi: 'Vuelve a Chūdan y retorna al centro (3 pasos pequeños, izquierdo primero).',
        shidachi: 'Retrocede izquierdo primero a Chūdan y vuelve al centro (derecho primero). Kamae-o-toku y 5 pasos atrás.',
      },
    ],
    commonMistakes: [
      'En Uchidachi, cortar hasta debajo de Gedan como en la Kata 1 (aquí el corte se detiene a la altura de la barbilla).',
      'En Shidachi, dejar caer el kensen detrás de la cabeza al hacer Suriage.',
    ],
    quiz: [
      {
        id: 't5-q1',
        question: '¿Qué técnica ejecuta Shidachi en la Kata 5?',
        options: ['Men-suriage-men', 'Men-nuki-men', 'Kote-suriage-kote', 'Men-nuki-dō'],
        correctIndex: 0,
        explanation: 'Shidachi barre el ataque de Men hacia arriba con el shinogi izquierdo (Suriage) y corta Shōmen.',
      },
      {
        id: 't5-q2',
        question: '¿Hasta dónde corta Uchidachi en Gohonme a diferencia de Ipponme?',
        options: [
          'Solo hasta la altura de la barbilla',
          'Hasta el suelo',
          'Al Kote derecho',
          'A la cintura',
        ],
        correctIndex: 0,
        explanation: 'El corte en la Kata 5 es rápido y seco hasta la altura de la barbilla.',
      },
    ],
  },
  {
    id: 'tachi-6',
    number: 6,
    group: 'tachi',
    image: './images/kamae-gedan.webp',
    sequenceImage: './images/kata-6-sequence.webp',
    japaneseName: 'Tachi Ropponme (六本目)',
    titleEs: 'Sexta Kata · Kote-suriage-kote',
    uchidachiKamae: 'Chūdan-no-kamae',
    shidachiKamae: 'Gedan-no-kamae',
    summary:
      'Shidachi presiona desde Gedan obligando a Uchidachi a subir a Jōdan y bajar a Chūdan; Uchidachi ataca Kote y Shidachi responde Kote-suriage-kote.',
    keyLesson:
      'Tierra (Gedan) presiona y controla al Agua (Chūdan) y al Fuego (Jōdan), respondiendo con un pequeño Suriage al Kote.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada al maai',
        uchidachi: 'En Chūdan, avanza 3 pasos grandes (derecho primero).',
        shidachi: 'En Gedan, avanza 3 pasos grandes (derecho primero).',
      },
      {
        stepNumber: 2,
        phase: 'Presión de Shidachi y subida a Jōdan',
        uchidachi: 'Al sentir la presión en los puños, retrocede (derecho primero) a Hidari-jōdan sin dejar que las hojas se toquen.',
        shidachi: 'Sube el kensen a Chūdan presionando los puños de Uchidachi; cuando Uchidachi sube a Jōdan, avanza un paso grande con el derecho apuntando al puño izquierdo.',
      },
      {
        stepNumber: 3,
        phase: 'Vuelta a Chūdan y Kote-suriage-kote',
        uchidachi: 'Ante el amago de Debana de Shidachi, retrocede a Chūdan y ataca el Migi-kote en waza pequeña.',
        shidachi: 'Retrocede a Chūdan, desplaza el pie izquierdo a la izquierda desviando con un Suriage corto del shinogi derecho y entra con el derecho al Migi-kote.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 4,
        phase: 'Zanshin en Hidari-jōdan',
        uchidachi: 'Abre la punta abajo-izquierda y da un paso grande atrás-izquierda sin encarar directamente.',
        shidachi: 'Avanza con el izquierdo subiendo la punta de garganta a rostro y asume Hidari-jōdan mostrando Zanshin.',
      },
      {
        stepNumber: 5,
        phase: 'Retorno y cierre',
        uchidachi: 'Paso grande adelante-derecha con el pie izquierdo volviendo al centro a Chūdan.',
        shidachi: 'Dos pasos grandes atrás-izquierda (izquierdo, derecho) al centro a Chūdan. Kamae-o-toku y 5 pasos atrás.',
      },
    ],
    commonMistakes: [
      'Hacer un Suriage demasiado grande y lento en vez de un semicírculo corto y vivo con el shinogi derecho.',
      'Permitir que choquen las hojas antes de que Uchidachi suba a Jōdan.',
    ],
    quiz: [
      {
        id: 't6-q1',
        question: '¿Cómo empieza Shidachi en Ropponme (Kata 6)?',
        options: ['Gedan-no-kamae', 'Chūdan-no-kamae', 'Hassō-no-kamae', 'Jōdan-no-kamae'],
        correctIndex: 0,
        explanation: 'Uchidachi empieza en Chūdan y Shidachi en Gedan.',
      },
      {
        id: 't6-q2',
        question: '¿Qué contraataque hace Shidachi tras provocar el ataque a Kote?',
        options: [
          'Kote-suriage-kote (desvía con shinogi derecho y golpea Migi-kote)',
          'Men-nuki-men',
          'Men-kaeshi-dō',
          'Tsuki al pecho',
        ],
        correctIndex: 0,
        explanation: 'Desvía con un Suriage rápido usando el shinogi derecho y golpea el Migi-kote.',
      },
    ],
  },
  {
    id: 'tachi-7',
    number: 7,
    group: 'tachi',
    image: './images/kamae-chudan.webp',
    sequenceImage: './images/kata-7-sequence.webp',
    japaneseName: 'Tachi Nanahonme (七本目)',
    titleEs: 'Séptima Kata · Men-nuki-dō',
    uchidachiKamae: 'Chūdan-no-kamae',
    shidachiKamae: 'Chūdan-no-kamae',
    summary:
      'Intercambio inicial de Tsuki y defensa, seguido de un gran Shōmen de Uchidachi que Shidachi esquiva en diagonal cortando Migi-dō con rodilla derecha al suelo.',
    keyLesson:
      'Enseña el corte de Dō en cruce (Nuki-dō) y un Zanshin elegante con giro en Waki-gamae.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada',
        uchidachi: 'Avanza 3 pasos grandes en Chūdan (derecho primero).',
        shidachi: 'Avanza 3 pasos grandes en Chūdan (derecho primero).',
      },
      {
        stepNumber: 2,
        phase: 'Tsuki y control',
        uchidachi: 'Entra ligero en okuri-ashi y apunta Tsuki al pecho con el shinogi izquierdo (filo abajo-derecha).',
        shidachi: 'Retrocede (izquierdo primero) extendiendo los brazos como devolviendo la presión con el filo abajo-izquierda.',
      },
      {
        stepNumber: 3,
        phase: 'Ataque Men y Nuki-dō',
        uchidachi: 'Recupera Chūdan y avanza izquierdo-derecho en ayumi-ashi lanzando un Shōmen amplio con todo el cuerpo.',
        shidachi: 'Desplaza pie derecho adelante-derecha, cruza pie izquierdo delante del derecho y corta el Migi-dō al pasar; apoya ligeramente la rodilla derecha al suelo con brazos extendidos.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 4,
        phase: 'Zanshin en Waki-gamae y giro',
        uchidachi: 'Retrocede con el izquierdo girando sobre el pie derecho para volver a encarar a Shidachi en Chūdan.',
        shidachi: 'Gira la hoja a Waki-gamae en Zanshin; luego levanta el bokutō sobre la cabeza girando a la izquierda sobre la rodilla derecha y apunta en Chūdan.',
      },
      {
        stepNumber: 5,
        phase: 'Sonkyo final del Tachi',
        uchidachi: 'Cede ligeramente y vuelve al centro manteniendo conexión.',
        shidachi: 'Vuelven al centro, hacen Sonkyo, Osametō, 5 pasos atrás, pasan a Sage-tō y saludan 15°.',
      },
    ],
    commonMistakes: [
      'Cortar el Dō en el primer paso en vez de en el segundo paso (al cruzar el pie izquierdo delante).',
      'Dejar caer el torso al apoyar la rodilla derecha tras el corte.',
    ],
    quiz: [
      {
        id: 't7-q1',
        question: '¿Qué golpe definitivo da Shidachi en Tachi Nanahonme?',
        options: [
          'Migi-dō (cortando al pasar y apoyando la rodilla derecha)',
          'Shōmen en salto',
          'Migi-kote',
          'Tsuki al cuello',
        ],
        correctIndex: 0,
        explanation: 'Esquiva el gran Shōmen entrando a la derecha y corta el Migi-dō en cruce.',
      },
      {
        id: 't7-q2',
        question: '¿Qué kamae muestra Shidachi en Zanshin tras cortar el Dō?',
        options: ['Waki-gamae (antes de girar de nuevo)', 'Hidari-jōdan', 'Gedan', 'Hassō'],
        correctIndex: 0,
        explanation: 'Tras la pausa del corte en Dō, gira el bokutō a Waki-gamae.',
      },
    ],
  },
  {
    id: 'kodachi-1',
    number: 8,
    group: 'kodachi',
    image: './images/reiho-sonkyo.webp',
    sequenceImage: './images/kodachi-1-sequence.webp',
    japaneseName: 'Kodachi Ipponme (小太刀 一本目)',
    titleEs: 'Primera de Kodachi · Ukenagashi-men',
    uchidachiKamae: 'Morote Hidari-jōdan (Tachi)',
    shidachiKamae: 'Chūdan Hanmi (Kodachi en mano derecha, izq. en cadera)',
    summary:
      'Shidachi entra en maai (Irimi) con espada corta; Uchidachi ataca Men y Shidachi desvía rozando (Ukenagashi) para responder Shōmen.',
    keyLesson:
      'Con arma corta hay que entrar con valentía (Irimi) al alcance del arma larga sin chocar frontalmente.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada en Hanmi',
        uchidachi: 'En Hidari-jōdan, avanza 3 pasos grandes (izquierdo primero).',
        shidachi: 'En Chūdan Hanmi (hombro izquierdo atrás, mano izquierda en cadera, punta a la cara rival), avanza 3 pasos grandes (derecho primero).',
      },
      {
        stepNumber: 2,
        phase: 'Ukenagashi y Shōmen',
        uchidachi: 'Al sentir la entrada de Shidachi, da paso derecho y corta Shōmen firme.',
        shidachi: 'Desplaza pie derecho adelante-derecha (izquierdo detrás abriendo el cuerpo a la izquierda), eleva la mano derecha sobre la cabeza desviando el filo en Ukenagashi con el shinogi izquierdo y corta Shōmen.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 3,
        phase: 'Zanshin y cierre',
        uchidachi: 'Acepta el golpe y vuelve a Chūdan.',
        shidachi: 'Tras una pausa, retrocede un paso en okuri-ashi subiendo a Jōdan en Zanshin; luego ambos vuelven al centro a Chūdan, Kamae-o-toku y 5 pasos atrás.',
      },
    ],
    commonMistakes: [
      'Bloquear en seco la espada larga en vez de dejar que resbale (Ukenagashi) por el shinogi.',
      'Dejar el brazo izquierdo suelto en vez de fijo en la cadera.',
    ],
    quiz: [
      {
        id: 'k1-q1',
        question: 'En las katas de Kodachi, ¿con cuántas manos sujeta Shidachi el kodachi?',
        options: [
          'Con la mano derecha sola (mano izquierda en la cadera)',
          'Con ambas manos como el Tachi',
          'Con la mano izquierda sola',
          'Alternando manos en cada paso',
        ],
        correctIndex: 0,
        explanation: 'El Kodachi se maneja con una mano (derecha) y la izquierda va apoyada en la cadera.',
      },
      {
        id: 'k1-q2',
        question: '¿Cómo defiende Shidachi el Shōmen en Kodachi Ipponme?',
        options: [
          'Ukenagashi con el shinogi izquierdo abriendo el cuerpo y corta Shōmen',
          'Retrocede en línea recta con Nuki',
          'Se agacha en Sonkyo',
          'Golpea Migi-kote',
        ],
        correctIndex: 0,
        explanation: 'Abre a la derecha dejando resbalar la hoja por el shinogi izquierdo (Ukenagashi) y corta Men.',
      },
    ],
  },
  {
    id: 'kodachi-2',
    number: 9,
    group: 'kodachi',
    image: './images/kamae-gedan.webp',
    sequenceImage: './images/kodachi-2-sequence.webp',
    japaneseName: 'Kodachi Nihonme (小太刀 二本目)',
    titleEs: 'Segunda de Kodachi · Ukenagashi e inmovilización',
    uchidachiKamae: 'Gedan-no-kamae (Tachi)',
    shidachiKamae: 'Chūdan Hanmi (punta al pecho)',
    summary:
      'Shidachi cubre el intento de subida de Uchidachi obligándole a pasar por Waki-gamae a Jōdan; desvía por el lado derecho y controla su brazo izquierdo.',
    keyLesson:
      'Controlar la iniciativa del arma larga entrando al costado derecho e inmovilizando el brazo armado.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Entrada',
        uchidachi: 'En Gedan, avanza 3 pasos grandes (derecho primero).',
        shidachi: 'En Chūdan Hanmi (punta ligeramente baja al pecho), avanza 3 pasos grandes (derecho primero).',
      },
      {
        stepNumber: 2,
        phase: 'Cobertura y Waki-gamae',
        uchidachi: 'Intenta subir a Chūdan; bloqueado, retrocede con el pie derecho a Waki-gamae directo.',
        shidachi: 'Cubre el Tachi con el shinogi izquierdo amenazando entrar y pasa a Chūdan (filo abajo) manteniendo presión.',
      },
      {
        stepNumber: 3,
        phase: 'Ataque y contraataque',
        uchidachi: 'Sin pausar en Waki-gamae, pasa a Hidari-jōdan y corta Shōmen con el pie derecho.',
        shidachi: 'Mueve pie izquierdo adelante-izquierda (derecho detrás abriendo a la derecha), desvía sobre la cabeza con el shinogi derecho (Ukenagashi) y corta Shōmen.',
        kiai: 'Uchidachi: "¡Yah!" · Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 4,
        phase: 'Control del brazo y Zanshin',
        uchidachi: 'Queda neutralizado y luego vuelve al centro (izquierdo primero).',
        shidachi: 'Agarra y presiona hacia abajo justo sobre el codo izquierdo de Uchidachi para inmovilizarlo, lleva el kodachi a la cadera derecha apuntando a la garganta. Vuelven al centro, Kamae-o-toku y 5 pasos atrás.',
      },
    ],
    commonMistakes: [
      'Agarrar la muñeca de Uchidachi en vez de controlar justo por encima del codo.',
      'Confundir el lado de apertura respecto a Kodachi 1 (aquí abres a la izquierda-frente con el pie izquierdo).',
    ],
    quiz: [
      {
        id: 'k2-q1',
        question: '¿Qué hace Shidachi justo después de cortar Shōmen en Kodachi 2?',
        options: [
          'Inmoviliza el brazo de Uchidachi presionando sobre el codo y apunta a la garganta desde la cadera derecha',
          'Sube a Hidari-jōdan',
          'Corta Migi-dō',
          'Da 3 pasos atrás inmediatamente',
        ],
        correctIndex: 0,
        explanation: 'Controla el brazo rival por encima del codo con la mano izquierda y apunta el kodachi a la garganta.',
      },
    ],
  },
  {
    id: 'kodachi-3',
    number: 10,
    group: 'kodachi',
    image: './images/kamae-chudan.webp',
    sequenceImage: './images/kodachi-3-sequence.webp',
    japaneseName: 'Kodachi Sanbonme (小太刀 三本目)',
    titleEs: 'Tercera de Kodachi · Suriotoshi y Surinagashi',
    uchidachiKamae: 'Chūdan-no-kamae (Tachi)',
    shidachiKamae: 'Gedan Hanmi (Mugamae)',
    summary:
      'Uchidachi ataca Men en el tercer paso; Shidachi barre y baja la hoja (Suriage-suriotoshi). Uchidachi corta Dō; Shidachi desliza hasta la tsuba (Surikomi) e inmoviliza sin herir.',
    keyLesson:
      'Enseña el valor de la vida: el kendo culmina dominando y neutralizando al oponente sin destruirlo.',
    steps: [
      {
        stepNumber: 1,
        phase: 'Mugamae',
        uchidachi: 'En Chūdan.',
        shidachi: 'En Gedan Hanmi (punta baja, mano izquierda en cadera, actitud de vacío sin kamae aparente).',
      },
      {
        stepNumber: 2,
        phase: 'Entrada al 3.º paso y Suriage-suriotoshi',
        uchidachi: 'Avanza desde el pie derecho y, en el 3.º paso, sube a Migi-jōdan y corta Shōmen.',
        shidachi: 'Avanza con él (derecho primero); al ataque en el 3.º paso, barre arriba (Suriage) y baja en espiral (Suriotoshi) la espada rival hacia la derecha de Uchidachi.',
        kiai: 'Uchidachi: "¡Yah!"',
      },
      {
        stepNumber: 3,
        phase: 'Dō y Surinagashi + Surikomi',
        uchidachi: 'Entra inmediatamente con el pie izquierdo para cortar el Migi-dō de Shidachi.',
        shidachi: 'Avanza con el pie izquierdo girando a la derecha, barre lateralmente el corte con el shinogi izquierdo (Surinagashi), desliza hasta la tsuba de Uchidachi (Surikomi) y fija su brazo por encima del codo con la mano izquierda.',
        kiai: 'Shidachi: "¡Toh!"',
      },
      {
        stepNumber: 4,
        phase: 'Zanshin y cierre definitivo',
        uchidachi: 'Retrocede 3 pasos (izquierdo primero) controlado por Shidachi.',
        shidachi: 'Sigue 3 pasos (derecho primero) con el kodachi en la cadera derecha apuntando a la garganta. Vuelven al centro, Sonkyo, Osametō, 5 pasos atrás, Sage-tō y saludos finales.',
      },
    ],
    commonMistakes: [
      'Bloquear en seco el corte de Dō en lugar de deslizar en Surinagashi y subir por la hoja hasta la tsuba (Surikomi).',
      'Apuntar la punta del kodachi hacia abajo al inmovilizar (debe apuntar ligeramente hacia arriba para bloquear el arma rival).',
    ],
    quiz: [
      {
        id: 'k3-q1',
        question: '¿Qué es lo especial del final de Kodachi Sanbonme (Kata 10)?',
        options: [
          'Nadie resulta cortado: Shidachi neutraliza el arma en la tsuba e inmoviliza el brazo',
          'Shidachi corta Shōmen tras un Aiuchi',
          'Termina con Tsuki al pecho',
          'Ambos bajan a Waki-gamae',
        ],
        correctIndex: 0,
        explanation:
          'Simboliza la meta suprema del kendo: dominar el conflicto y preservar la vida sin herir.',
      },
    ],
  },
];
