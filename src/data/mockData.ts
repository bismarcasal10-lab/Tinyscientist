import {
  Activity,
  Experiment,
  Book,
  VideoAnswer,
  ParentReview,
  VolunteerApplication,
  ImpactStats,
  QuestionSubmission
} from '../types';

export const initialActivities: Activity[] = [
  {
    id: 'act-1',
    title: 'The Amazing Human Heart Coloring & Anatomy Sheet',
    titleEs: 'Hoja de Anatomía y Coloreado del Sorprendente Corazón Humano',
    recommendedAge: 'Ages 7–9',
    topic: 'The Heart',
    difficulty: 'Easy',
    description: 'Discover how the 4 chambers of the heart pump oxygen-rich blood throughout your body. Color the chambers red and blue while learning key circulatory terms!',
    descriptionEs: 'Descubre cómo las 4 cavidades del corazón bombean sangre rica en oxígeno por todo tu cuerpo. ¡Colorea las cavidades en rojo y azul mientras aprendes términos clave!',
    previewImageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Illustrative diagram of human heart with labeled chambers for coloring',
    pdfPlaceholderName: 'heart_anatomy_coloring_sheet_tinyscientist.pdf',
    instructions: '1. Use a red crayon for oxygenated blood in the left atrium and ventricle.\n2. Use a blue crayon for deoxygenated blood returning to the right atrium.\n3. Trace the arrow paths to show how blood moves into the lungs.',
    instructionsEs: '1. Usa un crayón rojo para la sangre oxigenada en la aurícula y ventrículo izquierdos.\n2. Usa un crayón azul para la sangre sin oxígeno que regresa a la aurícula derecha.\n3. Sigue las flechas para ver cómo se mueve la sangre a los pulmones.',
    safetyNotes: 'Use rounded child-safe safety scissors when cutting along the heart fold line.',
    safetyNotesEs: 'Usa tijeras escolares de punta redonda si recortas la hoja.',
    relatedExperimentId: 'exp-3',
    status: 'Published',
    downloadsCount: 1420
  },
  {
    id: 'act-2',
    title: 'Brain Power! Neurons and Senses Explorer',
    titleEs: '¡Poder Cerebral! Explorador de Neuronas y Sentidos',
    recommendedAge: 'Ages 10–12',
    topic: 'The Brain',
    difficulty: 'Medium',
    description: 'Map out the 4 main lobes of the brain (Frontal, Parietal, Occipital, Temporal) and learn how electrical impulses travel through dendrites and axons.',
    descriptionEs: 'Mapea los 4 lóbulos principales del cerebro y aprende cómo los impulsos eléctricos viajan a través de dendritas y axones.',
    previewImageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Illustrated brain lobe map worksheet',
    pdfPlaceholderName: 'brain_power_neuron_map_tinyscientist.pdf',
    instructions: 'Label each lobe with its corresponding function (Vision, Memory, Movement, Decision Making). Solve the neuron signal maze at the bottom!',
    instructionsEs: 'Etiqueta cada lóbulo con su función correspondiente (Visión, Memoria, Movimiento, Decisiones). ¡Resuelve el laberinto de impulsos eléctricos!',
    safetyNotes: 'No special safety equipment required.',
    safetyNotesEs: 'No requiere equipo de seguridad especial.',
    status: 'Published',
    downloadsCount: 980
  },
  {
    id: 'act-3',
    title: 'Cellular World: Plant vs Animal Cells',
    titleEs: 'Mundo Celular: Célula Vegetal vs Célula Animal',
    recommendedAge: 'Ages 10–12',
    topic: 'Cells',
    difficulty: 'Medium',
    description: 'Compare the nucleus, mitochondria, cell membrane, and plant cell wall with side-by-side color-coded cutouts.',
    descriptionEs: 'Compara el núcleo, las mitocondrias, la membrana celular y la pared celular vegetal con recortes codificados por colores.',
    previewImageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Plant cell and animal cell comparison diagram sheet',
    pdfPlaceholderName: 'plant_animal_cells_tinyscientist.pdf',
    instructions: 'Color organelles based on the key: Nucleus (Purple), Mitochondria (Orange), Cell Wall (Green). Glue the labels in the correct places.',
    instructionsEs: 'Colorea las organelas según la guía: Núcleo (Morado), Mitocondria (Naranja), Pared Celular (Verde).',
    status: 'Published',
    downloadsCount: 1850
  },
  {
    id: 'act-4',
    title: 'DNA Double Helix Paper Craft & Secret Code',
    titleEs: 'Modelo de Doble Hélice de ADN y Código Secreto',
    recommendedAge: 'Ages 13–14',
    topic: 'DNA and Genetics',
    difficulty: 'Advanced',
    description: 'Cut and fold a 3D double helix model using nitrogen base pairing rules: Adenine pairs with Thymine, Cytosine with Guanine.',
    descriptionEs: 'Corta y dobla un modelo 3D de doble hélice usando las reglas de apareamiento de bases nitrogenadas: Adenina con Timina, Citosina con Guanina.',
    previewImageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'DNA paper model template worksheet',
    pdfPlaceholderName: 'dna_double_helix_3d_craft_tinyscientist.pdf',
    instructions: 'Pair A with T and C with G. Twist the paper strip gently to create a 3D spiraling DNA ladder.',
    instructionsEs: 'Empareja A con T y C con G. Gira la tira de papel para formar la escalera en espiral de ADN.',
    relatedExperimentId: 'exp-1',
    status: 'Published',
    downloadsCount: 2100
  },
  {
    id: 'act-5',
    title: 'Immune System Defenders vs Friendly Germs',
    titleEs: 'Defensores del Sistema Inmune vs Microbios',
    recommendedAge: 'Ages 4–6',
    topic: 'Germs and the Immune System',
    difficulty: 'Easy',
    description: 'Meet White Blood Cell Captain and Antibody Helpers! Color the superhero white blood cells protecting the body from silly germ characters.',
    descriptionEs: '¡Conoce al Capitán Glóbulo Blanco y sus Ayudantes Anticuerpos! Colorea a los superhéroes que protegen el cuerpo.',
    previewImageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Immune system superhero coloring sheet for young kids',
    pdfPlaceholderName: 'immune_defenders_coloring_tinyscientist.pdf',
    instructions: 'Color the white blood cells shield in gold and red! Help them chase away germs by drawing clean soap bubbles.',
    instructionsEs: '¡Colorea el escudo de los glóbulos blancos en dorado! Dibuja burbujas de jabón para limpiar los microbios.',
    relatedExperimentId: 'exp-4',
    status: 'Published',
    downloadsCount: 3100
  },
  {
    id: 'act-6',
    title: 'Rainbow Nutrition Plate & Healthy Food Sort',
    titleEs: 'Plato Nutritivo Arcoíris y Clasificación de Alimentos',
    recommendedAge: 'Ages 4–6',
    topic: 'Healthy Eating',
    difficulty: 'Easy',
    description: 'Learn why eating colorful fruits, vegetables, proteins, and whole grains keeps our heart and muscles strong and full of energy.',
    descriptionEs: 'Aprende por qué comer frutas, verduras, proteínas y granos mantiene nuestro corazón y músculos fuertes.',
    previewImageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Colorful healthy eating plate activity sheet',
    pdfPlaceholderName: 'rainbow_healthy_nutrition_tinyscientist.pdf',
    instructions: 'Cut out the food stickers and paste them on the MyPlate wheel according to food groups.',
    instructionsEs: 'Recorta las figuras de alimentos y pégalas en el plato según su grupo alimenticio.',
    status: 'Published',
    downloadsCount: 1640
  },
  {
    id: 'act-7',
    title: 'Medical Careers Matching & Hospital Exploration',
    titleEs: 'Carreras Médicas y Exploración Hospitalaria',
    recommendedAge: 'Ages 7–9',
    topic: 'Medical Careers',
    difficulty: 'Easy',
    description: 'Match healthcare tools (stethoscope, otoscope, reflex hammer, microscope) with Pediatricians, Cardiologists, Lab Scientists, and Nurses.',
    descriptionEs: 'Conecta herramientas médicas (estetoscopio, otoscopio, microscopio) con Pediatras, Cardiólogos, Científicos y Enfermeros.',
    previewImageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Medical careers matching activity worksheet',
    pdfPlaceholderName: 'medical_careers_matching_tinyscientist.pdf',
    instructions: 'Draw a line from the doctor or scientist to their everyday discovery tool.',
    instructionsEs: 'Dibuja una línea desde el doctor o científico hasta su herramienta de trabajo.',
    status: 'Published',
    downloadsCount: 1290
  },
  {
    id: 'act-8',
    title: 'Famous Pioneer Scientists: Dr. Charles Drew & Rosalind Franklin',
    titleEs: 'Científicos Pioneros: Dr. Charles Drew y Rosalind Franklin',
    recommendedAge: 'Ages 10–12',
    topic: 'Famous Scientists',
    difficulty: 'Medium',
    description: 'Biography worksheet and crossword puzzle celebrating Dr. Charles Drew (blood storage pioneer) and Rosalind Franklin (X-ray DNA researcher).',
    descriptionEs: 'Ficha biográfica y crucigrama celebrando al Dr. Charles Drew (pionero del banco de sangre) y a Rosalind Franklin (investigadora del ADN).',
    previewImageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Crossword puzzle and biography worksheet of famous scientists',
    pdfPlaceholderName: 'famous_pioneer_scientists_tinyscientist.pdf',
    instructions: 'Read the short biography passages and solve the 10-word crossword puzzle.',
    instructionsEs: 'Lee las biografías cortas y resuelve el crucigrama de 10 palabras.',
    status: 'Published',
    downloadsCount: 2400
  }
];

export const initialExperiments: Experiment[] = [
  {
    id: 'exp-1',
    title: 'Extracting DNA from Strawberries',
    titleEs: 'Extracción de ADN de Fresas',
    recommendedAge: 'Ages 10–12',
    estimatedMinutes: 25,
    difficulty: 'Medium',
    materialsNeeded: [
      '3 ripe strawberries',
      '1/2 cup warm tap water',
      '1/2 teaspoon table salt',
      '1 tablespoon dish soap',
      'Rubbing alcohol (70% or higher, chilled in freezer for 30 mins)',
      '1 resealable ziplock plastic bag',
      '1 coffee filter or fine mesh strainer',
      '1 clear glass cup',
      '1 wooden toothpick or coffee stirrer'
    ],
    materialsNeededEs: [
      '3 fresas maduras',
      '1/2 taza de agua tibia',
      '1/2 cucharadita de sal de mesa',
      '1 cucharada de jabón líquido para platos',
      'Alcohol para frotar (frío de congelador por 30 min)',
      '1 bolsa plástica con cierre tipo Ziploc',
      '1 filtro de café o colador fino',
      '1 vaso transparente',
      '1 palillo de madera'
    ],
    adultSupervisionRequired: true,
    safetyWarnings: [
      'An adult must handle and dispense the cold rubbing alcohol.',
      'Do not drink or consume the extraction mixture.',
      'Wear safety goggles if available to protect eyes from soap splatters.'
    ],
    safetyWarningsEs: [
      'Un adulto debe manipular y verter el alcohol frío.',
      'No beber ni ingerir la mezcla de extracción.',
      'Usar gafas de protección si están disponibles.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Prepare Extractor Liquid',
        titleEs: 'Preparar la Mezcla Extractora',
        instruction: 'In a cup, mix 1/2 cup water, 1/2 tsp salt, and 1 tbsp dish soap. Stir gently without making too many bubbles.',
        instructionEs: 'En un vaso, mezcla el agua, la sal y el jabón para platos. Revuelve suavemente sin hacer demasiadas burbujas.'
      },
      {
        stepNumber: 2,
        title: 'Mash Strawberries',
        titleEs: 'Triturar las Fresas',
        instruction: 'Place strawberries in the ziplock bag. Press out air, seal tightly, and gently crush the strawberries with your hands for 2 minutes until smooth.',
        instructionEs: 'Coloca las fresas en la bolsa. Saca el aire, cierra bien y aplasta con las manos suavemente durante 2 minutos.'
      },
      {
        stepNumber: 3,
        title: 'Break Cell Membranes',
        titleEs: 'Romper las Membranas Celulares',
        instruction: 'Pour 2 tablespoons of your extractor liquid into the bag with crushed strawberries. Reseal and mash gently for another minute.',
        instructionEs: 'Agrega 2 cucharadas de la mezcla extractora a la bolsa. Cierra y aplasta suavemente por 1 minuto más.'
      },
      {
        stepNumber: 4,
        title: 'Filter Strawberry Juice',
        titleEs: 'Filtrar el Jugo de Fresa',
        instruction: 'Place the coffee filter over a clear cup. Pour the strawberry mixture into the filter and let liquid drip into the cup.',
        instructionEs: 'Coloca el filtro de café sobre el vaso transparente. Vierte la mezcla y deja colar el líquido.'
      },
      {
        stepNumber: 5,
        title: 'Precipitate DNA Strands',
        titleEs: 'Precipitar las Cuerdas de ADN',
        instruction: 'Tilt the cup and slowly pour chilled rubbing alcohol down the side so it forms a separate layer on top of the red juice. Watch cloudy white spools appear!',
        instructionEs: 'Inclina el vaso y vierte despacio el alcohol frío. ¡Mira cómo aparecen fibras blancas sobre el jugo rojo!'
      },
      {
        stepNumber: 6,
        title: 'Spool the DNA',
        titleEs: 'Enrollar el ADN',
        instruction: 'Insert your toothpick into the top alcohol layer and gently spin it to spool out the real strawberry DNA!',
        instructionEs: 'Pasa el palillo por la capa de alcohol y gíralo suavemente para extraer el ADN real de la fresa.'
      }
    ],
    scientificExplanation: 'Strawberries are octoploid, meaning they have 8 copies of each chromosome! The dish soap breaks open cell membranes (lipid bilayers), salt causes DNA strands to clump together, and cold alcohol makes the DNA insoluble so it precipitates out as visible white strands.',
    scientificExplanationEs: 'Las fresas son octoploides (tienen 8 copias de cada cromosoma). El jabón rompe las membranas celulares, la sal agrupa el ADN y el alcohol frío hace que el ADN sea visible.',
    questionsToThinkAbout: [
      'Why do you think strawberries yield so much visible DNA compared to other fruits?',
      'What role did the dish soap play in opening up the plant cells?',
      'Do human cells also contain DNA inside a nucleus?'
    ],
    questionsToThinkAboutEs: [
      '¿Por qué crees que las fresas producen tanto ADN visible en comparación con otras frutas?',
      '¿Qué papel jugó el jabón de platos al abrir las células vegetales?',
      '¿Las células humanas también contienen ADN dentro de un núcleo?'
    ],
    relatedActivityId: 'act-4',
    relatedBookId: 'book-1',
    previewImageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-2',
    title: 'Building a Model Lung Using Balloons & Bottles',
    titleEs: 'Construyendo un Pulmón Modelo con Globos y Botellas',
    recommendedAge: 'Ages 7–9',
    estimatedMinutes: 20,
    difficulty: 'Easy',
    materialsNeeded: [
      '1 clear plastic 2-liter bottle (cut in half by adult)',
      '2 small latex balloons (pink or red)',
      '1 large latex balloon',
      '2 flexible plastic drinking straws',
      'Y-connector or tape',
      'Clay or playdough',
      'Scissors'
    ],
    materialsNeededEs: [
      '1 botella plástica transparente (cortada a la mitad por un adulto)',
      '2 globos pequeños',
      '1 globo grande',
      '2 pajillas o popotes flexibles',
      'Cinta adhesiva o plastilina',
      'Tijeras'
    ],
    adultSupervisionRequired: true,
    safetyWarnings: [
      'Adults must cut the plastic bottle half to avoid sharp edges.',
      'Uninflated balloons pose a choke hazard for children under 3 years old.'
    ],
    safetyWarningsEs: [
      'Un adulto debe cortar la botella para evitar bordes afilados.',
      'Los globos desinflados pueden ser un peligro de asfixia para niños menores de 3 años.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Bottle Preparation',
        titleEs: 'Preparar la Botella',
        instruction: 'Have an adult cut off the bottom half of the plastic bottle.',
        instructionEs: 'Un adulto debe cortar la mitad inferior de la botella plástica.'
      },
      {
        stepNumber: 2,
        title: 'Attach Lung Balloons',
        titleEs: 'Colocar Globos Pulmonares',
        instruction: 'Tape one small balloon tightly around the end of each drinking straw.',
        instructionEs: 'Pega con cinta un globo pequeño en el extremo de cada pajilla.'
      },
      {
        stepNumber: 3,
        title: 'Seal the Trachea',
        titleEs: 'Sellar la Tráquea',
        instruction: 'Insert straws into top bottle neck and seal completely with playdough.',
        instructionEs: 'Inserta las pajillas en la boca de la botella y sella totalmente con plastilina.'
      },
      {
        stepNumber: 4,
        title: 'Diaphragm Stretch',
        titleEs: 'Estirar el Diafragma',
        instruction: 'Cut large balloon in half, stretch it tightly over bottom of bottle, and secure with tape.',
        instructionEs: 'Corta el globo grande a la mitad, estíralo sobre la base de la botella y asegúralo con cinta.'
      },
      {
        stepNumber: 5,
        title: 'Breathe In and Out!',
        titleEs: '¡Inhala y Exhala!',
        instruction: 'Pull down on the bottom diaphragm balloon knot. Watch the inner lung balloons inflate!',
        instructionEs: 'Jala hacia abajo el nudo del globo inferior. ¡Observa cómo se inflan los globos internos!'
      }
    ],
    scientificExplanation: 'When you pull down on the bottom balloon (your diaphragm muscle), it increases volume inside the bottle, dropping pressure. Air rushes in through straws (trachea) to fill your lung balloons!',
    scientificExplanationEs: 'Al jalar el globo inferior (tu músculo diafragma), aumenta el espacio dentro de la botella y disminuye la presión. ¡El aire entra rápidamente por las pajillas para inflar tus pulmones!',
    questionsToThinkAbout: [
      'What happens to your lungs when you cough or sneeze?',
      'Why is air pressure inside the chest so important for breathing?'
    ],
    questionsToThinkAboutEs: [
      '¿Qué le sucede a tus pulmones cuando toses o estornudas?',
      '¿Por qué es tan importante la presión del aire en el pecho para respirar?'
    ],
    relatedActivityId: 'act-1',
    previewImageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-3',
    title: 'Creating a Homemade Stethoscope',
    titleEs: 'Creando un Estetoscopio Casero',
    recommendedAge: 'Ages 4–6',
    estimatedMinutes: 15,
    difficulty: 'Easy',
    materialsNeeded: [
      '1 plastic funnel',
      '1 paper towel cardboard tube',
      'Electrical or painter tape',
      '1 small balloon (optional diaphragm cover)'
    ],
    materialsNeededEs: [
      '1 embudo plástico',
      '1 tubo de cartón de servilletas de papel',
      'Cinta aislante o adhesiva',
      '1 globo pequeño'
    ],
    adultSupervisionRequired: true,
    safetyWarnings: [
      'Never press the tubing directly inside anyone’s ear canal!',
      'Hold the tube outside near the ear gently.'
    ],
    safetyWarningsEs: [
      '¡Nunca introduzcas el tubo directamente en el oído!',
      'Sostén el tubo suavemente cerca de la oreja.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Attach Funnel',
        titleEs: 'Unir el Embudo',
        instruction: 'Insert narrow end of funnel into the cardboard tube.',
        instructionEs: 'Inserta el extremo angosto del embudo en el tubo de cartón.'
      },
      {
        stepNumber: 2,
        title: 'Tape Securely',
        titleEs: 'Pegar con Cinta',
        instruction: 'Wrap tape tightly around the joint so no air escapes.',
        instructionEs: 'Envuelve cinta alrededor de la unión para que no se escape el aire.'
      },
      {
        stepNumber: 3,
        title: 'Listen to Heartbeat',
        titleEs: 'Escuchar el Latido',
        instruction: 'Place wide funnel top on helper’s chest (slightly to the left of middle) and put ear to open tube end!',
        instructionEs: 'Coloca el embudo sobre el pecho de tu ayudante (un poco a la izquierda) y pon tu oído en el otro extremo.'
      }
    ],
    scientificExplanation: 'Sound waves from heart valve closures travel through the funnel and get focused inside the cardboard tube directly to your ear canal, amplifying the sound!',
    scientificExplanationEs: 'Las ondas sonoras del latido del corazón viajan por el embudo y se concentran dentro del tubo directo a tu oído.',
    questionsToThinkAbout: [
      'Does your heart beat faster or slower after doing 10 jumping jacks?',
      'Why do doctors listen to your heart and lungs during checkups?'
    ],
    questionsToThinkAboutEs: [
      '¿Tu corazón late más rápido o más despacio después de hacer 10 saltos?',
      '¿Por qué los doctores escuchan tu corazón y pulmones en las revisiones?'
    ],
    relatedActivityId: 'act-1',
    previewImageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-4',
    title: 'How Soap Affects Pepper in Water (Germ Surface Tension)',
    titleEs: 'Cómo Afecta el Jabón al Pimienta en Agua (Tensión Superficial de Microbios)',
    recommendedAge: 'Ages 4–6',
    estimatedMinutes: 10,
    difficulty: 'Easy',
    materialsNeeded: [
      '1 shallow white plate or bowl',
      'Water',
      'Ground black pepper',
      '1 drop liquid hand soap'
    ],
    materialsNeededEs: [
      '1 plato hondo blanco',
      'Agua',
      'Pimienta negra molida',
      '1 gota de jabón líquido'
    ],
    adultSupervisionRequired: false,
    safetyWarnings: [
      'Do not rub eyes if hands touch black pepper.'
    ],
    safetyWarningsEs: [
      'No sobárse los ojos si las manos tocan la pimienta.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Fill Plate with Water',
        titleEs: 'Llenar el Plato con Agua',
        instruction: 'Pour water into plate until about 1/2 inch deep.',
        instructionEs: 'Vierte agua en el plato hasta llenar medio centímetro.'
      },
      {
        stepNumber: 2,
        title: 'Sprinkle Pepper Germs',
        titleEs: 'Espolvorear Pimienta (Microbios)',
        instruction: 'Shake black pepper evenly across top of water surface.',
        instructionEs: 'Espolvorea pimienta de manera uniforme sobre la superficie del agua.'
      },
      {
        stepNumber: 3,
        title: 'Test Clean vs Soapy Finger',
        titleEs: 'Probar Dedo con y sin Jabón',
        instruction: 'Touch center with clean finger (nothing happens). Now dip finger in soap and touch pepper again. Watch pepper shoot to edges!',
        instructionEs: 'Toca el centro con tu dedo limpio (nada pasa). Ahora pon una gota de jabón en tu dedo y vuelve a tocar. ¡Mira la pimienta salir huyendo!'
      }
    ],
    scientificExplanation: 'Water molecules hold tightly together creating surface tension. Soap breaks surface tension instantly, causing water molecules to pull outward and carry pepper flakes away!',
    scientificExplanationEs: 'Las moléculas de agua están muy unidas creando tensión superficial. El jabón rompe esta tensión y hace que la pimienta huya a los bordes.',
    questionsToThinkAbout: [
      'Why is washing hands with soap better than using just plain water?',
      'How long should we scrub our hands when washing with soap?'
    ],
    questionsToThinkAboutEs: [
      '¿Por qué lavar las manos con jabón es mejor que usar solo agua?',
      '¿Cuántos segundos debemos frotar las manos al lavarnos?'
    ],
    relatedActivityId: 'act-5',
    previewImageUrl: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-5',
    title: 'Growing a Bean Plant in a Ziplock Window Bag',
    titleEs: 'Cultivando una Planta de Frijol en una Bolsa Transparente',
    recommendedAge: 'Ages 4–6',
    estimatedMinutes: 15,
    difficulty: 'Easy',
    materialsNeeded: [
      '1 clear ziplock plastic bag',
      '2 dried pinto or kidney beans',
      '1 paper towel or cotton ball',
      'Water',
      'Tape for window mounting'
    ],
    materialsNeededEs: [
      '1 bolsa transparente ziploc',
      '2 frijoles secos',
      '1 servilleta de papel o algodón',
      'Agua',
      'Cinta adhesiva para la ventana'
    ],
    adultSupervisionRequired: false,
    safetyWarnings: [
      'Do not place small beans in mouth.'
    ],
    safetyWarningsEs: [
      'No llevarse los frijoles a la boca.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Dampen Paper Towel',
        titleEs: 'Humedecer el Papel',
        instruction: 'Wet paper towel with water and squeeze out excess drops so it is damp, not soaking.',
        instructionEs: 'Moja la servilleta y exprímela para que esté húmeda pero no goteando.'
      },
      {
        stepNumber: 2,
        title: 'Place Beans in Bag',
        titleEs: 'Poner Frijoles en la Bolsa',
        instruction: 'Fold paper towel inside bag and slip beans between bag side and towel.',
        instructionEs: 'Dobla el papel dentro de la bolsa y coloca los frijoles entre el plástico y el papel.'
      },
      {
        stepNumber: 3,
        title: 'Hang on Sunny Window',
        titleEs: 'Colgar en Ventana Soleada',
        instruction: 'Zip bag shut almost completely (leave tiny crack for air) and tape to sunny window. Check daily for roots and green sprouts!',
        instructionEs: 'Cierra la bolsa casi por completo y pégala a la ventana. ¡Revisa todos los días para ver las raíces y brotes!'
      }
    ],
    scientificExplanation: 'Germination begins when moisture softens the bean seed coat. Inside is an embryo plant and endosperm food store. Sunlight fuels photosynthesis as true leaves emerge!',
    scientificExplanationEs: 'La germinación inicia cuando la humedad ablanda la cubierta de la semilla. La luz del sol impulsa la fotosíntesis cuando crecen las primeras hojas verdes.',
    questionsToThinkAbout: [
      'Which grows first: the root pointing down or the shoot pointing up?',
      'What three things does a plant need to survive?'
    ],
    questionsToThinkAboutEs: [
      '¿Qué crece primero: la raíz hacia abajo o el brote hacia arriba?',
      '¿Cuáles son las tres cosas que necesita una planta para vivir?'
    ],
    previewImageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-6',
    title: 'Testing Which Objects Sink or Float (Density Lab)',
    titleEs: 'Laboratorio de Densidad: ¿Hunde o Flota?',
    recommendedAge: 'Ages 4–6',
    estimatedMinutes: 15,
    difficulty: 'Easy',
    materialsNeeded: [
      'Large basin of water',
      'Household objects (pennies, cork, plastic toy, apple, aluminum foil ball, wooden stick)',
      'Sink/Float prediction worksheet'
    ],
    materialsNeededEs: [
      'Recipiente con agua',
      'Objetos caseros (monedas, corcho, juguete plástico, manzana, bolita de papel aluminio, palito)',
      'Hoja de predicciones'
    ],
    adultSupervisionRequired: false,
    safetyWarnings: [
      'Keep water basin away from electrical outlets and electronic devices.'
    ],
    safetyWarningsEs: [
      'Mantener el agua lejos de contactos eléctricos.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Make Predictions',
        titleEs: 'Hacer Predicciones',
        instruction: 'Pick up each object and guess if it will sink or float. Write predictions on your chart.',
        instructionEs: 'Toma cada objeto y adivina si flotará o se hundirá.'
      },
      {
        stepNumber: 2,
        title: 'Test in Water',
        titleEs: 'Probar en Agua',
        instruction: 'Place items gently one by one in water bowl and record actual observations!',
        instructionEs: 'Coloca suavemente cada objeto en el agua y anota lo que sucede.'
      }
    ],
    scientificExplanation: 'Objects denser than water sink, while objects less dense than water float! Shape also matters because displaced water creates buoyant upward force.',
    scientificExplanationEs: 'Los objetos más densos que el agua se hunden; los menos densos flotan debido a la fuerza de flotabilidad.',
    questionsToThinkAbout: [
      'Why does a heavy wooden log float while a tiny metal coin sinks?',
      'Can you shape aluminum foil into a boat that holds pennies?'
    ],
    questionsToThinkAboutEs: [
      '¿Por qué un tronco pesado flota pero una pequeña moneda se hunde?',
      '¿Puedes darle forma de barco al papel de aluminio para llevar monedas?'
    ],
    previewImageUrl: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-7',
    title: 'Baking Soda and Vinegar Chemical Reaction',
    titleEs: 'Reacción Química de Bicarbonato y Vinagre',
    recommendedAge: 'Ages 7–9',
    estimatedMinutes: 15,
    difficulty: 'Easy',
    materialsNeeded: [
      '2 tablespoons baking soda (sodium bicarbonate)',
      '1/2 cup white vinegar (acetic acid)',
      '1 tall plastic bottle or cup',
      'Food coloring drops',
      'Tray or baking sheet for overflow catch'
    ],
    materialsNeededEs: [
      '2 cucharadas de bicarbonato de sodio',
      '1/2 taza de vinagre blanco',
      '1 vaso o botella plástica',
      'Gotas de colorante vegetal',
      'Bandeja para atrapar derrames'
    ],
    adultSupervisionRequired: true,
    safetyWarnings: [
      'Do not get vinegar in eyes (stings). Rinse immediately with cool water if contact occurs.'
    ],
    safetyWarningsEs: [
      'Evitar contacto del vinagre con los ojos.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Base Mix',
        titleEs: 'Mezcla Base',
        instruction: 'Add baking soda and 2 drops of food coloring into the container set on tray.',
        instructionEs: 'Coloca el bicarbonato y colorante en el contenedor dentro de la bandeja.'
      },
      {
        stepNumber: 2,
        title: 'Eruption!',
        titleEs: '¡Erupción!',
        instruction: 'Pour vinegar in all at once and watch fizzy carbon dioxide gas foam expand!',
        instructionEs: '¡Vierte el vinagre de golpe y observa la espuma de dióxido de carbono expandirse!'
      }
    ],
    scientificExplanation: 'An acid (acetic acid in vinegar) reacts with a base (sodium bicarbonate) to form carbonic acid, which instantly decomposes into water and fizzing carbon dioxide gas (CO2)!',
    scientificExplanationEs: 'El ácido del vinagre reacciona con la base de bicarbonato para producir gas dióxido de carbono (CO2) lleno de burbujas.',
    questionsToThinkAbout: [
      'Was this reaction endothermic (cool to touch) or exothermic (warm)?',
      'What gas bubbled up during the eruption?'
    ],
    questionsToThinkAboutEs: [
      '¿Se sintió fría o caliente la reacción al tocar la botella?',
      '¿Qué gas creó las burbujas durante la erupción?'
    ],
    previewImageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-8',
    title: 'Modeling Blood Flow Through Tubes & Valves',
    titleEs: 'Modelo de Flujo Sanguíneo a través de Tubos y Válvulas',
    recommendedAge: 'Ages 10–12',
    estimatedMinutes: 20,
    difficulty: 'Medium',
    materialsNeeded: [
      'Clear plastic aquarium tubing (2 feet)',
      'Water mixed with red food coloring',
      'Plastic squeeze bottle or syringe',
      'One-way valve connector or clothespin clamp'
    ],
    materialsNeededEs: [
      'Tubo plástico transparente (60 cm)',
      'Agua con colorante rojo',
      'Botella apretable o jeringa plástica sin aguja',
      'Pinza para ropa'
    ],
    adultSupervisionRequired: true,
    safetyWarnings: [
      'Do not use sharp needles or real medical devices.'
    ],
    safetyWarningsEs: [
      'No usar agujas ni dispositivos médicos reales.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Connect Tubing',
        titleEs: 'Conectar Tubos',
        instruction: 'Attach plastic tube to squeeze bottle filled with red water.',
        instructionEs: 'Conecta el tubo plástico a la botella con agua roja.'
      },
      {
        stepNumber: 2,
        title: 'Simulate Heart Pulse',
        titleEs: 'Simular Pulso Cardíaco',
        instruction: 'Squeeze bottle rhythmically and pinch tube shut between squeezes to demonstrate how heart valves prevent backflow.',
        instructionEs: 'Aprieta la botella a ritmo y presiona el tubo para ver cómo las válvulas evitan el retroceso de la sangre.'
      }
    ],
    scientificExplanation: 'Veins contain tiny one-way flap valves that prevent blood from flowing backward due to gravity on its journey back to the heart!',
    scientificExplanationEs: '¡Las venas contienen pequeñas válvulas unidireccionales que evitan que la sangre retroceda por la gravedad!',
    questionsToThinkAbout: [
      'What would happen if heart valves became leaky?',
      'How does exercise help skeletal muscles push vein blood back up?'
    ],
    questionsToThinkAboutEs: [
      '¿Qué pasaría si las válvulas del corazón tuvieran fugas?',
      '¿Cómo ayuda el ejercicio a impulsar la sangre de regreso al corazón?'
    ],
    relatedActivityId: 'act-1',
    previewImageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-9',
    title: 'Fingerprint Detective: Loops, Whorls, and Arches',
    titleEs: 'Detective de Huellas Dactilares: Lazos, Espirales y Arcos',
    recommendedAge: 'Ages 7–9',
    estimatedMinutes: 15,
    difficulty: 'Easy',
    materialsNeeded: [
      'Pencil graphite (rubbed thick on paper)',
      'Clear scotch tape',
      'White index card or paper',
      'Magnifying glass'
    ],
    materialsNeededEs: [
      'Lápiz de grafito (frotado en papel)',
      'Cinta transparente scotch',
      'Tarjeta blanca de papel',
      'Lupa'
    ],
    adultSupervisionRequired: false,
    safetyWarnings: [
      'Wash hands with soap after dusting graphite.'
    ],
    safetyWarningsEs: [
      'Lavar las manos después de usar el grafito.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Graphite Pad',
        titleEs: 'Almohadilla de Grafito',
        instruction: 'Shade a dark 1-inch square heavily with soft pencil on paper.',
        instructionEs: 'Rellena un cuadro oscuro de grafito con lápiz sobre un papel.'
      },
      {
        stepNumber: 2,
        title: 'Print Transfer',
        titleEs: 'Transferir Huella',
        instruction: 'Rub index finger on graphite patch, press clear tape on finger, and stick tape on white index card.',
        instructionEs: 'Frota tu dedo en el grafito, pega cinta transparente sobre tu dedo y pégala en la tarjeta blanca.'
      },
      {
        stepNumber: 3,
        title: 'Classify Pattern',
        titleEs: 'Clasificar el Patrón',
        instruction: 'Examine under magnifying glass: Is your print a Loop (60%), Whorl (35%), or Arch (5%)?',
        instructionEs: 'Examina con lupa: ¿Tu huella es un Lazo (60%), Espiral (35%) o Arco (5%)?'
      }
    ],
    scientificExplanation: 'Friction ridges form on fingers before birth due to amniotic fluid pressure in the womb. No two humans—not even identical twins—have identical fingerprints!',
    scientificExplanationEs: 'Las huellas se forman antes de nacer. Ninguna persona en el mundo—ni siquiera gemelos idénticos—tiene las mismas huellas dactilares.',
    questionsToThinkAbout: [
      'Do your left and right hand fingers share similar patterns?',
      'How do forensic scientists use friction ridge uniqueness in medicine and safety?'
    ],
    questionsToThinkAboutEs: [
      '¿Los dedos de tu mano izquierda y derecha tienen patrones parecidos?',
      '¿Cómo usan los científicos forenses las huellas en medicina y seguridad?'
    ],
    previewImageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    id: 'exp-10',
    title: 'Demonstrating Handwashing Germ Removal with UV Lotion',
    titleEs: 'Demostración de Eliminación de Microbios con Lavado de Manos',
    recommendedAge: 'Ages 4–6',
    estimatedMinutes: 10,
    difficulty: 'Easy',
    materialsNeeded: [
      'Glitter or washable glow lotion',
      'Soap and warm water',
      'Timer (20 seconds)'
    ],
    materialsNeededEs: [
      'Purpurina/Glitters lavables o crema radiante',
      'Jabón y agua tibia',
      'Temporizador (20 segundos)'
    ],
    adultSupervisionRequired: false,
    safetyWarnings: [
      'Avoid getting glitter or lotion near eyes.'
    ],
    safetyWarningsEs: [
      'Evitar contacto con los ojos.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Spread Germ Glitter',
        titleEs: 'Esparcir la Purpurina (Microbios)',
        instruction: 'Rub a drop of glitter lotion between palms to represent microscopic germs.',
        instructionEs: 'Frota una gota de purpurina entre tus palmas para simular microbios.'
      },
      {
        stepNumber: 2,
        title: 'Rinse with Water Only',
        titleEs: 'Enjuagar Solo con Agua',
        instruction: 'Rinse for 5 seconds under water without soap. Notice glitter stays stuck!',
        instructionEs: 'Enjuaga por 5 segundos sin jabón. ¡Nota como la purpurina sigue pegada!'
      },
      {
        stepNumber: 3,
        title: 'Full 20-Second Soap Scrub',
        titleEs: 'Frotar con Jabón 20 Segundos',
        instruction: 'Lather soap for 20 seconds while singing Happy Birthday twice. Rinse clean!',
        instructionEs: 'Enjabona por 20 segundos cantando Cumpleaños Feliz dos veces. ¡Enjuaga bien!'
      }
    ],
    scientificExplanation: 'Soap molecules have hydrophobic tails that latch onto oils holding germs and hydrophilic heads that dissolve in water, pulling germs completely off skin!',
    scientificExplanationEs: 'El jabón se une a los aceites que atrapan a los microbios y los desprende por completo con el agua.',
    questionsToThinkAbout: [
      'Which areas of the hand are most often missed when washing quickly?',
      'Why should we clean under our fingernails?'
    ],
    questionsToThinkAboutEs: [
      '¿Qué partes de la mano se nos olvida lavar con más frecuencia?',
      '¿Por qué debemos limpiar debajo de las uñas?'
    ],
    relatedActivityId: 'act-5',
    previewImageUrl: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  }
];

export const initialBooks: Book[] = [
  {
    id: 'book-1',
    title: 'The Human Body: A First Book of Biology for Children',
    author: 'Dr. Mary Elizabeth Thornton & Public Domain Heritage',
    recommendedAge: 'Ages 7–9',
    readingLevel: 'Grade 3–4',
    topic: 'The Human Body',
    language: 'English',
    pageCount: 64,
    summary: 'A classic, illustrated guide exploring how bones support our bodies, muscles move us, and organs work together in balance.',
    summaryEs: 'Una guía clásica e ilustrada que explora cómo los huesos sostienen nuestro cuerpo, los músculos nos mueven y los órganos trabajan en equilibrio.',
    parentEducatorNotes: 'Public Domain resource legally free for classroom printing and family story time.',
    parentEducatorNotesEs: 'Recurso de Dominio Público legalmente gratuito para imprimir en clase y leer en familia.',
    availabilityType: 'Public Domain',
    readOnlineUrl: '#read-book-1',
    fullTextContent: `CHAPTER 1: YOUR WONDERFUL FRAMEWORK\n\nLook in the mirror! What keeps you standing tall? Inside your body are 206 hard bones connected together to form your skeleton. Bones are living tissues that protect soft organs. Your skull acts like a strong bicycle helmet protecting your brain. Your ribcage forms a protective cage around your heart and lungs.\n\nCHAPTER 2: MUSCLES IN MOTION\n\nEvery time you smile, jump, or blink, you are using muscles! Muscles are elastic bands attached to bones by tendons. When a muscle contracts, it gets shorter and pulls the bone. Try bending your arm—feel your bicep tighten!`,
    fullTextContentEs: `CAPÍTULO 1: TU MARAVILLOSA ESTRUCTURA\n\n¡Mírate al espejo! ¿Qué te mantiene de pie? Dentro de tu cuerpo hay 206 huesos duros conectados formando tu esqueleto. El cráneo protege el cerebro como un casco de bicicleta y las costillas cuidan tu corazón y pulmones.`,
    pdfDownloadUrl: '#download-book-1-pdf',
    isbn: '978-0-123456-78-9',
    coverPlaceholderUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80',
    coverAlt: 'Book cover illustration of human anatomy for children',
    relatedLessons: ['act-1', 'exp-3'],
    status: 'Published'
  },
  {
    id: 'book-2',
    title: 'El Viaje de la Célula Exploradora (The Cell Journey)',
    author: 'Elena Gomez, Educator & Open Science Library',
    recommendedAge: 'Ages 10–12',
    readingLevel: 'Grade 5–6',
    topic: 'Cells',
    language: 'Bilingual',
    pageCount: 48,
    summary: 'Join Cyto the Cell as he visits organelle neighborhoods, meets mitochondria energy powerplants, and discovers ribosome protein builders!',
    summaryEs: '¡Acompaña a Cito la Célula mientras visita vecindarios de organelas, conoce a las centrales de energía mitocondrias y descubre a los ribosomas!',
    parentEducatorNotes: 'Bilingual Spanish-English STEM storybook ideal for dual-language learning.',
    parentEducatorNotesEs: 'Libro de cuentos STEM bilingüe ideal para programas de inmersión en dos idiomas.',
    availabilityType: 'Open License',
    readOnlineUrl: '#read-book-2',
    fullTextContent: `Hello Explorer! I am Cyto the Cell. Welcome to my microscopic city! The cell membrane is our city wall, checking who enters. Inside, the nucleus holds our instruction masterplan written in DNA code!`,
    fullTextContentEs: `¡Hola Explorador! Soy Cito la Célula. ¡Bienvenido a mi ciudad microscópica! La membrana es nuestra muralla y el núcleo contiene el plano con las instrucciones de ADN.`,
    pdfDownloadUrl: '#download-book-2-pdf',
    isbn: '978-1-987654-32-1',
    coverPlaceholderUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    coverAlt: 'Bilingual cell biology book cover',
    relatedLessons: ['act-3', 'exp-1'],
    status: 'Published'
  },
  {
    id: 'book-3',
    title: 'Adventures in Space & Astronomy',
    author: 'National Science Teachers Heritage Collection',
    recommendedAge: 'Ages 7–9',
    readingLevel: 'Grade 3–4',
    topic: 'Space',
    language: 'English',
    pageCount: 52,
    summary: 'Travel across our Solar System! Discover gravity, craters on the Moon, gas giants, and distant stars through simple diagrams.',
    summaryEs: '¡Viaja por nuestro Sistema Solar! Descubre la gravedad, los cráteres de la Luna y estrellas lejanas.',
    parentEducatorNotes: 'Public library recommended title available through WorldCat.',
    parentEducatorNotesEs: 'Título recomendado por bibliotecas públicas disponible a través de WorldCat.',
    availabilityType: 'Library Catalog',
    isbn: '978-0-555123-45-6',
    coverPlaceholderUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    coverAlt: 'Space exploration book cover with stars and planets',
    status: 'Published'
  },
  {
    id: 'book-4',
    title: 'Microbe Heroes: Protecting Our Healthy Immune Shield',
    author: 'Dr. Sarah Lin, MD & Community Health Education Press',
    recommendedAge: 'Ages 4–6',
    readingLevel: 'Grade K–2',
    topic: 'Germs and the Immune System',
    language: 'English',
    pageCount: 32,
    summary: 'A heartwarming story teaching young children how vaccines, good sleep, healthy vegetables, and soap arm our immune heroes.',
    summaryEs: 'Una conmovedora historia que enseña a los más pequeños cómo las vacunas, el sueño, las verduras y el jabón fortalecen nuestro sistema inmune.',
    parentEducatorNotes: 'Open-license educational resource.',
    parentEducatorNotesEs: 'Recurso educativo de licencia abierta.',
    availabilityType: 'Open License',
    readOnlineUrl: '#read-book-4',
    fullTextContent: `Meet Leuk, the White Blood Cell Hero! Whenever a cold virus enters, Leuk signals the immune army to make custom antibodies.`,
    fullTextContentEs: `¡Conoce a Leuk, el Héroe Glóbulo Blanco! Cuando entra un virus, Leuk avisa al ejército inmune para crear anticuerpos.`,
    isbn: '978-0-888999-11-2',
    coverPlaceholderUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    coverAlt: 'Immune system hero children book cover',
    relatedLessons: ['act-5', 'exp-4', 'exp-10'],
    status: 'Published'
  }
];

export const initialVideoAnswers: VideoAnswer[] = [
  {
    id: 'vid-1',
    questionTitle: 'Why is blood red?',
    questionTitleEs: '¿Por qué la sangre es roja?',
    volunteerName: 'Marcus Vance',
    volunteerMajor: 'Biochemistry Major',
    collegeName: 'State University',
    topic: 'The Human Body',
    educationalResponse: 'Blood gets its rich red color from millions of microscopic red blood cells containing a protein called hemoglobin! Hemoglobin binds with iron atoms and oxygen gas from your lungs. Just like iron turns reddish-rust when exposed to air, iron inside hemoglobin turns bright crimson red when carrying oxygen through your arteries!',
    educationalResponseEs: '¡La sangre debe su color rojo a millones de glóbulos rojos que contienen una proteína llamada hemoglobina! La hemoglobina se une con átomos de hierro y oxígeno de tus pulmones. Así como el hierro se vuelve rojizo con el aire, ¡el hierro de la hemoglobina se vuelve rojo brillante al llevar oxígeno!',
    videoDuration: '2:15',
    captionsAvailable: true,
    transcript: 'Hi Tiny Scientists! I am Marcus, a biochemistry student. Have you ever wondered why blood is red? Inside your bloodstream are millions of tiny red blood cells shaped like donuts without holes. They carry a special iron-rich protein called hemoglobin. When you breathe in air, oxygen sticks to hemoglobin’s iron, creating a bright red color! When blood delivers oxygen to muscles and returns to the heart, it becomes darker red.',
    transcriptEs: '¡Hola Pequeños Científicos! Soy Marcus, estudiante de bioquímica. ¿Te has preguntado por qué la sangre es roja? Dentro de tu sangre hay millones de glóbulos rojos con una proteína de hierro llamada hemoglobina...',
    sourcesUsed: [
      'National Institutes of Health (NIH) - Blood Basics',
      'American Society of Hematology - Red Blood Cells Guide'
    ],
    reviewedDate: '2026-07-15',
    reviewerName: 'Dr. Anita Roy, MD',
    reviewerRole: 'Pediatrician & Educational Reviewer',
    status: 'Published'
  },
  {
    id: 'vid-2',
    questionTitle: 'How does the heart pump?',
    questionTitleEs: '¿Cómo bombea el corazón?',
    volunteerName: 'Sophia Chen',
    volunteerMajor: 'Pre-Med / Neuroscience',
    collegeName: 'City College of Science',
    topic: 'The Heart',
    educationalResponse: 'Your heart is a double-sided muscle pump about the size of your clenched fist! Electrical signals travel through specialized pacemaker cardiac cells, telling the top chambers (atria) and bottom chambers (ventricles) to contract in a perfect 1-2 rhythm, squeezing blood into your arteries over 100,000 times every day!',
    educationalResponseEs: '¡Tu corazón es un músculo de bomba doble del tamaño de tu puño! Señales eléctricas le dicen a las cavidades que se contraigan en un ritmo perfecto 1-2, ¡bombeando sangre más de 100,000 veces al día!',
    videoDuration: '2:40',
    captionsAvailable: true,
    transcript: 'Hello curious explorers! I am Sophia. Think of your heart as a team of four mechanical rooms working in harmony. The top chambers collect blood and squeeze it into the bigger bottom chambers, which shoot it out to your lungs and toes!',
    transcriptEs: '¡Hola exploradores curiosos! Soy Sophia. Piensen en el corazón como un equipo de cuatro habitaciones que trabajan en armonía...',
    sourcesUsed: [
      'American Heart Association - Circulation for Kids',
      'Mayo Clinic - Heart Muscle Anatomy'
    ],
    reviewedDate: '2026-07-20',
    reviewerName: 'Professor James Miller, PhD',
    reviewerRole: 'Physiology Department Chair',
    status: 'Published'
  },
  {
    id: 'vid-3',
    questionTitle: 'How do vaccines teach the immune system?',
    questionTitleEs: '¿Cómo enseñan las vacunas al sistema inmune?',
    volunteerName: 'David O’Connor',
    volunteerMajor: 'Immunology & Public Health',
    collegeName: 'University Health Alliance',
    topic: 'Germs and the Immune System',
    educationalResponse: 'Think of a vaccine as a "Wanted Poster" for your immune system! A vaccine gives white blood cells a harmless preview fragment or code of a germ so they can practice making memory antibodies without you ever getting sick.',
    educationalResponseEs: '¡Piensa en una vacuna como un cartel de "Se Busca" para tu sistema inmune! Le da a los glóbulos rojos una vista previa inofensiva para que practiquen crear anticuerpos.',
    videoDuration: '3:05',
    captionsAvailable: true,
    transcript: 'Welcome back Tiny Scientists! Today we ask how vaccines work. Vaccines show your immune defenders a harmless mock practice key. Your immune memory cells save this key so if real germs appear, your antibodies destroy them instantly!',
    transcriptEs: '¡Bienvenidos de nuevo Pequeños Científicos! Las vacunas muestran a tus defensas una clave inofensiva de práctica...',
    sourcesUsed: [
      'Centers for Disease Control (CDC) - How Vaccines Work',
      'World Health Organization (WHO) - Vaccine Safety Education'
    ],
    reviewedDate: '2026-07-28',
    reviewerName: 'Dr. Clara Hernandez, MD',
    reviewerRole: 'Infectious Disease Specialist',
    status: 'Published'
  }
];

export const initialParentReviews: ParentReview[] = [
  {
    id: 'rev-1',
    targetId: 'act-1',
    targetTitle: 'The Amazing Human Heart Coloring & Anatomy Sheet',
    targetType: 'Activity',
    parentNickname: 'MamaScience_99',
    childAgeRange: 'Ages 7–9',
    starRating: 5,
    reviewText: 'My 8-year-old daughter loved coloring the red and blue chambers! The instructions were so clear and it sparked a 20-minute conversation about blood circulation before bedtime.',
    readingLevelFeedback: 'Perfect for 3rd graders',
    languageFeedback: 'Clear English terminology',
    parentEmailPrivate: 'private_mama@example.com',
    consentGiven: true,
    isReported: false,
    createdAt: '2026-07-18',
    status: 'Published'
  },
  {
    id: 'rev-2',
    targetId: 'exp-1',
    targetTitle: 'Extracting DNA from Strawberries',
    targetType: 'Experiment',
    parentNickname: 'TeacherCarlos_ESL',
    childAgeRange: 'Ages 10–12',
    starRating: 5,
    reviewText: 'We performed this in our 5th grade classroom with student volunteers. Seeing the real white DNA strands spool onto the toothpick was an absolute magic moment for my students!',
    readingLevelFeedback: 'Very accessible instructions',
    languageFeedback: 'Bilingual translation made it effortless for Spanish ESL parents',
    parentEmailPrivate: 'private_teacher@example.com',
    consentGiven: true,
    isReported: false,
    createdAt: '2026-07-22',
    status: 'Published'
  }
];

export const initialVolunteers: VolunteerApplication[] = [
  {
    id: 'vol-1',
    fullName: 'Samantha Rivera',
    email: 'samantha.r@university.edu',
    collegeOrOrg: 'Metro State University',
    academicMajor: 'Biology & Pre-Med',
    rolesOfInterest: ['Recording educational videos', 'Creating short science lessons'],
    relevantExperience: 'Tutuor for elementary STEM club and volunteer at local children hospital.',
    languagesSpoken: ['English', 'Spanish'],
    availabilityHoursPerWeek: 4,
    agreedToSafetyRules: true,
    submittedAt: '2026-07-10',
    status: 'Published'
  }
];

export const initialImpactStats: ImpactStats = {
  amountRaised: 18450,
  booksPurchased: 1240,
  booksDelivered: 1100,
  communitiesServed: 34,
  activeVolunteersCount: 42,
  worksheetsPrinted: 18200
};
