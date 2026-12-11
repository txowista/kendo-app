import type { EtiquetteGuide } from '../types';

export const ETIQUETTE_GUIDES: EtiquetteGuide[] = [
  {
    id: 'reiho-class',
    image: './images/reiho-seiza.webp',
    title: 'Inicio y fin de clase (Reihō)',
    japaneseTitle: '礼法 · 黙想',
    subtitle: 'Secuencia exacta al empezar y terminar el entrenamiento',
    when: 'En fila (Seiretsu) antes de empezar y al cerrar la clase',
    steps: [
      {
        title: 'Alineación (Seiretsu)',
        command: 'Seiretsu!',
        kana: 'せいれつ',
        detail:
          'Todos en fila mirando al Shōmen (frente del dojo). Los grados más altos a la derecha (del lado del Kamiza) y los principiantes hacia la izquierda. Shinai en posición Sage-tō (mano izquierda, filo arriba/adelante según dojo).',
      },
      {
        title: 'Arrodillarse (Seiza)',
        command: 'Seiza!',
        kana: 'せいざ',
        detail:
          'Baja primero la rodilla izquierda y luego la derecha. Siéntate sobre los talones con los dedos gordos de los pies tocándose o ligeramente cruzados, espalda recta. Coloca el shinai a tu izquierda, tsuba alineada con la rodilla y tsuru (cuerda) hacia fuera/derecha.',
      },
      {
        title: 'Meditación (Mokuso)',
        command: 'Mokuso!',
        kana: 'もくそう',
        detail:
          'Cierra los ojos suavemente, manos sobre los muslos (o mano izquierda sobre la derecha con pulgares tocándose). Respira lento por la nariz vaciando la mente. Termina cuando griten "Mokuso yame!".',
      },
      {
        title: 'Saludo al frente (Shōmen ni rei)',
        command: 'Shōmen ni rei!',
        kana: 'しょうめんにれい',
        detail:
          'Inclínate hacia delante deslizando las manos al tatami formando un triángulo frente a las rodillas. Sube primero las manos al terminar.',
      },
      {
        title: 'Saludo al Sensei (Sensei ni rei)',
        command: 'Sensei ni rei!',
        kana: 'せんせいにれい',
        detail:
          'Saludo al maestro diciendo "Onegaishimasu" (al inicio) o "Arigatō gozaimashita" (al final). Espera a que el sensei empiece a incorporarse antes de subir tú.',
      },
      {
        title: 'Saludo entre compañeros (Otagai ni rei)',
        command: 'Otagai ni rei!',
        kana: 'おたがいにれい',
        detail:
          'Saludo mutuo con "Onegaishimasu" / "Arigatō gozaimashita". Al levantarte (Tatte / Kiritsu), sube primero la pierna derecha y luego la izquierda.',
      },
    ],
    tips: [
      'Regla de oro para sentarte y levantarte: rodilla IZQUIERDA baja primero, pierna DERECHA sube primero (así la espada a la izquierda nunca queda bloqueada).',
      'Si llevas Men puesto en Seiza al final de clase, espera la orden "Men-tore!" para quitártelo antes o después según indique tu dojo.',
    ],
  },
  {
    id: 'gear-tying',
    diagram: 'gear-tying',
    title: 'Cómo atarse Kendōgi, Hakama y Bōgu (paso a paso visual)',
    japaneseTitle: '着装 · 紐の結び方',
    subtitle: 'Solapas, cintas delanteras/traseras de Hakama, Tenugui, Men y Dō',
    when: 'Antes de salir al tatami y al oír "Men-tsuke!"',
    steps: [
      {
        title: 'Kendōgi: solapa izquierda siempre encima',
        command: 'Kendōgi',
        kana: 'けんどうぎ',
        detail:
          'Ata primero el cordón interior y cruza el lado izquierdo sobre el derecho.',
      },
      {
        title: 'Hakama: cintas delanteras → Koshi-ita → cintas traseras',
        command: 'Hakama',
        kana: 'はかま',
        detail:
          'Cruza las cintas delanteras por detrás, encaja la lengüeta Hera del Koshi-ita y ata las cintas traseras delante en lazo plano.',
      },
      {
        title: 'Tenugui y Men-himo',
        command: 'Men-tsuke!',
        kana: 'めんつけ',
        detail:
          'Recoge el pelo con el Tenugui, encaja la barbilla en el Men y pasa los cordones rectos por la mitad de la rejilla para atar detrás.',
      },
    ],
  },
  {
    id: 'shinai-carry',
    image: './images/shinai-carry.webp',
    title: 'Cómo llevar el Shinai (Sage-tō y Tai-tō)',
    japaneseTitle: '提げ刀 · 帯刀',
    subtitle: 'Nunca arrastrar la punta ni pasar el shinai por encima de otros',
    when: 'Siempre que camines o esperes dentro del dojo',
    steps: [
      {
        title: 'Sage-tō (posición de descanso / caminar)',
        command: 'Sage-tō',
        kana: 'さげとう',
        detail:
          'Sujeta el shinai con la mano IZQUIERDA justo delante de la tsuba (dedo índice cerca de la tsuba), brazo relajado al costado, la cuerda (tsuru) hacia arriba y la punta (sakigawa) apuntando ligeramente hacia atrás y abajo sin tocar el suelo.',
      },
      {
        title: 'Pasar a Tai-tō (en la cintura)',
        command: 'Tai-tō',
        kana: 'たいとう',
        detail:
          'Sube el shinai a la cadera izquierda como si estuviera metido en el obi (cinturón), sujeto con la mano izquierda y el pulgar izquierdo apoyado en la tsuba listo para desenvainar.',
      },
      {
        title: 'Saludo inicial de pie (Ritsurei)',
        command: 'Ritsurei',
        kana: 'りつれい',
        detail:
          'En Sage-tō, inclina el torso unos 15° manteniendo la mirada en el compañero (o 30° hacia el Shōmen mirando al suelo).',
      },
      {
        title: 'Cruzar el dojo con respeto',
        detail:
          'Nunca camines por delante del Shōmen si puedes rodear, nunca pises un shinai o bōgu en el suelo, y nunca apoyes el shinai en el suelo como si fuera un bastón.',
      },
    ],
  },
  {
    id: 'bogu-put-on',
    diagram: 'bogu',
    title: 'Ponerse y quitarse el Bōgu (Men-tsuke / Men-tore)',
    japaneseTitle: '面着け · 面取れ',
    subtitle: 'Orden limpio para no atarte ni quedarte el último',
    when: 'Antes de empezar ejercicios de contacto y al terminar',
    steps: [
      {
        title: '1. Tare (protector de cadera)',
        command: 'Tare',
        kana: 'たれ',
        detail:
          'Póntelo antes del Dō (muchos ya salen de vestuario con Tare puesto). Ata los cordones firmes alrededor de la cintura y mete los extremos limpios.',
      },
      {
        title: '2. Dō (peto)',
        command: 'Dō',
        kana: 'どう',
        detail:
          'Pasa los cordones superiores por detrás del cuello/hombros cruzados y átalos con lazo por delante. Ata los cordones laterales atrás a la altura de la cintura.',
      },
      {
        title: '3. Tenugui (pañuelo en la cabeza)',
        command: 'Tenugui',
        kana: 'てぬぐい',
        detail:
          'Recoge todo el pelo y el sudor sin que queden puntas sueltas colgando sobre los ojos o la nuca.',
      },
      {
        title: '4. Men (careta)',
        command: 'Men-tsuke!',
        kana: 'めんつけ',
        detail:
          'En Seiza (rodilla izquierda primero), coloca el Men desde la barbilla hacia arriba, estira el tejido atrás, cruza los himo y haz un lazo limpio detrás (nunca puntas de más de ~40 cm ni sueltas).',
      },
      {
        title: '5. Kote (guantes)',
        command: 'Kote',
        kana: 'こて',
        detail:
          'Ponte siempre el Kote IZQUIERDO primero y el DERECHO después (para quitártelos, al revés: derecho primero, izquierdo después). Mete las mangas del kendōgi dentro.',
      },
      {
        title: 'Al oír "Men-tore!" (quitarse el equipo)',
        command: 'Men-tore!',
        kana: 'めんとれ',
        detail:
          'Orden inverso: quita Kote derecho → Kote izquierdo (colócalos ordenados a tu derecha o sobre el Dō), desata el Men desde atrás y quítatelo sin tirar de la rejilla metálica, retira el Tenugui y quédate en Seiza atento.',
      },
    ],
    tips: [
      'Regla mnemotécnica para los Kote: entra por la IZQUIERDA (ponerse: izq → der), sale por la DERECHA (quitarse: der → izq).',
      'Cuando te quites el Men en clase, coloca los Kote sobre el Tare/rodillas o ordenados junto a ti, nunca desparramados.',
    ],
  },
  {
    id: 'keiko-pair',
    image: './images/reiho-sonkyo.webp',
    title: 'Protocolo con pareja (Sonkyo y saludo de combate)',
    japaneseTitle: '蹲踞 · 抜き刀 · 納め刀',
    subtitle: 'Lo que haces cada vez que cambias de compañero (Motodachi)',
    when: 'Antes y después de Kirikaeshi, Uchikomi, Kakari-geiko o Ji-geiko',
    steps: [
      {
        title: '1. Acércate a la distancia justa (9 pasos aprox. / 2-3 m)',
        detail:
          'Ponte frente a tu pareja con el shinai en Sage-tō (mano izquierda).',
      },
      {
        title: '2. Saludo mutuo de pie (Tōrei / Ritsurei)',
        command: 'Onegaishimasu!',
        kana: 'おねがいします',
        detail:
          'Inclinación de 15° manteniendo el contacto visual y diciendo "Onegaishimasu!" con voz clara.',
      },
      {
        title: '3. Pasar a Tai-tō y dar 3 pasos al frente',
        command: 'Tai-tō',
        kana: 'たいとう',
        detail:
          'Sube el shinai a la cadera izquierda y da 3 pasos hacia delante (empezando con el pie derecho) hasta llegar a Issoku-ittō-no-maai.',
      },
      {
        title: '4. Desenvainar y agacharse (Nukitō + Sonkyo)',
        command: 'Sonkyo!',
        kana: 'そんきょ',
        detail:
          'Al entrar al último paso, saca el shinai y baja en cuclillas (Sonkyo) con la espalda recta, rodillas abiertas y las puntas cruzadas ligeramente. Desde ahí sube a Chūdan-no-kamae cuando estéis listos (o a la orden "Hajime!").',
      },
      {
        title: '5. Al oír "Yame!" o terminar la serie',
        command: 'Yame! · Osametō',
        kana: 'やめ',
        detail:
          'Vuelve a Sonkyo, envaina el shinai en la cadera izquierda (Osametō), levántate, da 5 pasos atrás (retrocediendo desde el pie izquierdo), pasa a Sage-tō y saluda diciendo "Arigatō gozaimashita!".',
      },
    ],
  },
  {
    id: 'shinai-parts',
    diagram: 'shinai',
    title: 'Partes del Shinai y zonas válidas (Yūkō-datotsu)',
    japaneseTitle: '竹刀の部位 · 有効打突',
    subtitle: 'Qué parte de tu shinai tiene que golpear y qué tienes que cuidar',
    when: 'Para entender correcciones del sensei sobre "el monouchi" o "la tsuru"',
    steps: [
      {
        title: 'Tsuru (cuerda amarilla/blanca)',
        command: 'Tsuru',
        kana: 'つる',
        detail:
          'Representa el LOMO (parte no cortante) de la katana. Siempre mira hacia arriba (en chūdan); el filo real (Ha) está en el lado opuesto.',
      },
      {
        title: 'Monouchi (zona de corte)',
        command: 'Monouchi',
        kana: 'ものうち',
        detail:
          'El tercio superior del shinai, justo entre la punta (Sakigawa) y la cinta de cuero central (Nakayui). Solo con el Monouchi un golpe es válido.',
      },
      {
        title: 'Nakayui (cinta de cuero a 1/3 de la punta)',
        command: 'Nakayui',
        kana: 'なかゆい',
        detail:
          'Marca el límite inferior del Monouchi. Si golpeas más abajo del Nakayui, golpeas mal (falta de distancia o brazos encogidos).',
      },
      {
        title: 'Tsuka y Tsuba (empuñadura y guarda)',
        command: 'Tsuka / Tsuba',
        kana: 'つか',
        detail:
          'Mano IZQUIERDA al final de la Tsuka (sujeta firme con meñique/anular, es el motor del golpe). Mano DERECHA cerca de la Tsuba (guía y relaja).',
      },
    ],
  },
];
