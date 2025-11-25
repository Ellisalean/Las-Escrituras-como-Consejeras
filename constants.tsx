import React from 'react';
import { BookData, TimelineEvent, SectionData, Section } from './types';
import { Heart, Scale, History, MessageCircle, BookOpen, Lightbulb, Target, PenTool, UserCheck, Ear, Shield, AlertTriangle, Scissors, HelpCircle } from 'lucide-react';

// 1. CONFIGURACIÓN DEL MENÚ LATERAL
export const NAV_ITEMS = [
  { id: 'intro', label: 'Introducción', icon: <Target size={22} /> },
  { id: 'canon', label: 'Fundamentos', icon: <Shield size={22} /> }, // Antes Canon
  { id: 'history', label: 'Ejemplos Bíblicos', icon: <History size={22} /> },
  { id: 'books', label: 'Humanismo', icon: <Ear size={22} /> }, // Antes Método Socrático
  { id: 'theology', label: 'Práctica y Dinámicas', icon: <UserCheck size={22} /> }, // Antes Teología
];

// 2. DATOS PARA LA LÍNEA DE TIEMPO (Ejemplos Bíblicos de Convicción)
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2 Samuel 12",
    title: "Natán y David",
    description: "El uso de la parábola para despertar la conciencia antes de la confrontación directa.",
    details: "Técnica: Primero la parábola (deja que la persona se juzgue a sí misma), luego la aplicación directa: '¡Tú eres aquel hombre!'.\n\nNatán no entró acusando. Contó una historia que despertó el sentido de justicia de David. Cuando David condenó al hombre rico de la historia, ya no tenía excusa para sí mismo. La convicción vino de adentro hacia afuera.",
    imageUrl: "https://www.gospelimages.es/images/content/paintings/126/image_nathan_rebukes_david_normal.jpg"
  },
  {
    year: "Juan 4",
    title: "Jesús y la Samaritana",
    description: "Convicción sin humillación pública. Apuntando al problema central con delicadeza.",
    details: "Solo una frase: 'Vete, llama a tu marido'.\n\nJesús no le dio un sermón sobre el adulterio. Él tocó el punto doloroso con una instrucción simple que obligó a la mujer a reconocer su realidad ('No tengo marido'). Jesús validó su verdad ('Bien has dicho') y luego reveló su identidad mesiánica. Convicción relacional, no legalista.",
    imageUrl: "https://m.media-amazon.com/images/I/61WfuekLbQL._AC_UF894,1000_QL80_.jpg"
  },
  {
    year: "Hechos 2",
    title: "Pedro en Pentecostés",
    description: "El uso de la Escritura para explicar la realidad presente y llamar al arrepentimiento.",
    details: "Pedro citó a Joel y los Salmos para explicar lo que la gente estaba viendo. No atacó a la multitud con insultos, sino que expuso el hecho: 'A este Jesús... vosotros matasteis'.\n\nResultado: 'Al oír esto, se compungieron de corazón y dijeron... ¿Qué haremos?'. La exposición clara de la Verdad + el Espíritu Santo produce acción, no defensa.",
    imageUrl: "https://caminord.com/wp-content/uploads/2023/04/MiguelMarte-2.jpg"
  },
  {
    year: "Juan 8",
    title: "La Mujer Adúltera",
    description: "Desarmando a los acusadores y ofreciendo gracia transformadora.",
    details: "Jesús usa el silencio y una frase ('El que esté libre de pecado...') para dispersar a los acusadores.\n\nNota crucial: Jesús NO suaviza el pecado. Le dice 'Ni yo te condeno' PERO añade inmediatamente 'Vete y no peques más'. La gracia precede al mandato de santidad, dándole poder para cumplirlo.",
    imageUrl: "https://i0.wp.com/famvin.org/es/files/2019/03/neither-do-i-condemn-thee.jpg?ssl=1"
  }
];

// NOTA: BOOKS_DATA ya no se usa para la sección 'books' (Humanismo) ya que ahora usa diapositivas,
// pero se mantiene para evitar errores de tipo si se reusa en otro lugar.
export const BOOKS_DATA: BookData[] = [];

// 4. CONTENIDO DE LAS DIAPOSITIVAS
export const SECTION_CONTENT: Record<string, SectionData> = {
  
  // --- INTRODUCCIÓN ---
  [Section.INTRO]: {
    id: Section.INTRO,
    title: "Introducción",
    slides: [
      {
        id: 'intro-1',
        title: 'El Martillo vs. La Mano',
        content: (
          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 italic text-slate-700">
               "¿Alguna vez alguien te confrontó un pecado... pero en vez de ayudarte, sentiste que te estaban aplastando con un versículo?"
            </div>
            <p className="text-lg text-slate-700">
              Yo conozco esa sensación: culpa, vergüenza, ganas de huir. Te sientes juzgado por la persona, no convencido por Dios.
            </p>
            <p className="text-lg text-slate-700">
              Pero cuando te lo entregan con lágrimas en los ojos, con humildad... diciendo "yo también he estado ahí", entonces no te sientes condenado, te sientes amado.
            </p>
            <div className="bg-royal-50 p-4 rounded-lg border-l-4 border-royal-500">
               <p className="font-bold text-royal-700">Juan 3:17</p>
               <p className="text-royal-800">"Porque no envió Dios a su Hijo al mundo para condenar al mundo, sino para que el mundo sea salvo por él."</p>
            </div>
          </div>
        )
      },
      {
        id: 'intro-2',
        title: 'Objetivos de la Clase',
        content: (
          <div className="space-y-4">
             <p className="mb-4 text-lg font-medium">Invitamos al verdadero protagonista: <span className="text-royal-600 font-bold">El Espíritu Santo</span>.</p>
             <div className="bg-scholar-900 text-white p-4 rounded-lg mb-6 shadow-lg text-center">
                <h3 className="font-serif text-xl">Juan 16:8</h3>
                <p className="italic">"Y cuando él venga, convencerá al mundo de pecado, de justicia y de juicio."</p>
             </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-start gap-3">
                 <Target className="text-royal-500 mt-1 shrink-0" />
                 <p>Comprender que la convicción es obra del Espíritu, no nuestra elocuencia.</p>
              </div>
              <div className="flex items-start gap-3">
                 <BookOpen className="text-royal-500 mt-1 shrink-0" />
                 <p>Aprender a seleccionar pasajes con precisión y sensibilidad pastoral.</p>
              </div>
              <div className="flex items-start gap-3">
                 <Heart className="text-royal-500 mt-1 shrink-0" />
                 <p>Diferenciar entre confrontación bíblica y manipulación ("bibliazo").</p>
              </div>
            </div>
          </div>
        )
      }
    ],
    quiz: [
      {
        id: 1,
        question: "Según Juan 16:8, ¿quién es el único que verdaderamente convence de pecado?",
        options: ["El consejero con buenos argumentos", "La conciencia de la persona", "El Espíritu Santo", "El pastor de la iglesia"],
        correctIndex: 2
      }
    ]
  },

  // --- FUNDAMENTOS (Antes Canon) ---
  [Section.CANON]: {
    id: Section.CANON,
    title: "Fundamentos: El Bisturí",
    slides: [
      {
        id: 'fund-1',
        title: 'La Ilustración del Cirujano',
        content: (
          <div className="space-y-6">
             <div className="flex justify-center gap-8 mb-6">
                <div className="text-center">
                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"><UserCheck className="text-blue-600"/></div>
                   <p className="font-bold text-sm">El Cirujano</p>
                   <p className="text-xs text-slate-500">Espíritu Santo</p>
                </div>
                <div className="text-center">
                   <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2"><Scissors className="text-slate-600"/></div>
                   <p className="font-bold text-sm">El Bisturí</p>
                   <p className="text-xs text-slate-500">La Palabra</p>
                </div>
                <div className="text-center">
                   <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2"><Lightbulb className="text-amber-600"/></div>
                   <p className="font-bold text-sm">El Ayudante</p>
                   <p className="text-xs text-slate-500">Tú (Consejero)</p>
                </div>
             </div>
             
             <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                <h4 className="font-bold text-lg mb-2 text-royal-600">¿Quién corta y quién cura?</h4>
                <p className="text-slate-700">
                   En una cirugía, el ayudante <strong>nunca corta</strong>. Solo sostiene el bisturí y lo pone en la mano del cirujano.
                   Nosotros somos el ayudante. La Palabra es el bisturí (Hebreos 4:12).
                </p>
                <p className="mt-4 font-bold text-slate-900">
                   ¿Qué pasa si el ayudante decide cortar él mismo con sus propias palabras?
                </p>
                <p className="text-red-600 italic">→ Herida, infección, desastre.</p>
             </div>
          </div>
        )
      },
      {
        id: 'fund-2',
        title: 'Usar la Biblia vs. "Bibliazo"',
        content: (
          <div className="space-y-4">
            <p className="text-lg mb-2">La Biblia puede ser usada como un espejo para revelar el alma, o como un garrote para ganar discusiones.</p>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h4 className="font-bold text-green-800 mb-2 flex items-center"><Heart size={16} className="mr-2"/> Uso Correcto</h4>
                  <ul className="text-sm space-y-2 text-green-900">
                     <li>• Contexto completo</li>
                     <li>• Con humildad y lágrimas</li>
                     <li>• Objetivo: Restaurar</li>
                     <li>• Ejemplo: Jesús (Mateo 4)</li>
                  </ul>
               </div>
               <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="font-bold text-red-800 mb-2 flex items-center"><AlertTriangle size={16} className="mr-2"/> Manipulación</h4>
                  <ul className="text-sm space-y-2 text-red-900">
                     <li>• Versículo aislado</li>
                     <li>• Con orgullo o enojo</li>
                     <li>• Objetivo: Tener la razón</li>
                     <li>• Ejemplo: Satanás (Mateo 4:6)</li>
                  </ul>
               </div>
            </div>
            <p className="text-sm text-slate-500 italic mt-2">Ejemplo común: Usar Efesios 4:31 para callar a alguien que está dolido, sin escuchar su dolor primero.</p>
          </div>
        )
      }
    ],
    quiz: [
      {
        id: 2,
        question: "¿Cuál es el peligro de usar la Biblia como un 'Bibliazo'?",
        options: ["Que la persona se aburra", "Que hiere y cierra el corazón en lugar de restaurar", "Que el versículo sea muy largo", "Que se nos olvide la cita"],
        correctIndex: 1
      }
    ]
  },

  // --- HUMANISMO (Antes Método Socrático / Books) ---
  [Section.BOOKS]: {
    id: Section.BOOKS,
    title: "Humanismo y Consejería",
    slides: [
      {
        id: 'hum-1',
        title: 'Un toque humanista: La Escucha Activa',
        content: (
          <div className="space-y-6">
             <div className="bg-scholar-50 p-5 rounded-lg border-l-4 border-scholar-800 shadow-sm">
               <h3 className="font-serif font-bold text-xl mb-2 flex items-center gap-2"><BookOpen size={20}/> Santiago 1:19</h3>
               <p className="italic">"todo hombre sea pronto para oír, tardo para hablar, tardo para airarse"</p>
             </div>
             
             <p className="text-lg">
                La escucha activa no es solo oír palabras, sino <strong>"sentir al otro como parte de nosotros"</strong> —un arte que apaga el "piloto automático" mental para abrirse a perspectivas ajenas con empatía total.
             </p>

             <div className="bg-white p-4 rounded-lg border border-slate-200">
                <p className="text-slate-700">
                   <strong>El problema común:</strong> La mayoría "oye" pero no escucha (solo 3 minutos seguidos según estudios). El "ruido mental" (preparar respuestas, defenderse) convierte diálogos en monólogos.
                </p>
             </div>

             <blockquote className="border-l-4 border-royal-500 pl-4 italic text-slate-600">
                "Se necesita coraje para levantarse y hablar, pero mucho más para sentarse y escuchar." <br/>
                <span className="text-sm font-bold text-royal-600 not-italic">- Winston Churchill</span>
             </blockquote>
          </div>
        )
      },
      {
        id: 'hum-2',
        title: 'Técnicas de Escucha Activa',
        content: (
          <div className="space-y-5">
             <h3 className="font-bold text-scholar-900 text-lg">¿Cómo practicarla?</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-blue-50 p-4 rounded-lg">
                 <h4 className="font-bold text-blue-800 mb-1">1. Elimina distracciones</h4>
                 <p className="text-sm">Detén el diálogo interno. Respira profundo. Enfócate en todos los sentidos (mirada, silencio).</p>
               </div>
               <div className="bg-purple-50 p-4 rounded-lg">
                 <h4 className="font-bold text-purple-800 mb-1">2. Actitud Clave</h4>
                 <p className="text-sm">Libre de juicios. No des consejos de inmediato; acoge primero. "Abraza la existencia del otro".</p>
               </div>
             </div>

             <div className="bg-royal-50 p-4 rounded-lg border border-royal-200">
                <p className="font-bold text-royal-800 mb-2">La Regla del 80/20</p>
                <p className="text-royal-900">
                   Escucha el <strong>80%</strong> para que el <strong>20%</strong> (la Escritura) impacte realmente.
                   <br/>
                   <span className="italic font-normal">Evita el "bibliazo" al priorizar la empatía.</span>
                </p>
             </div>

             <div className="text-sm text-slate-600 bg-white p-3 rounded border border-slate-100">
               <strong>Errores comunes:</strong> Juicio prematuro, distracciones o "responder antes de oír" (Proverbios 18:13), lo cual cierra al otro y causa daño.
             </div>
          </div>
        )
      },
      {
        id: 'hum-3',
        title: 'El Enfoque Socrático',
        content: (
          <div className="space-y-4">
             <p className="text-lg">
               El <strong>método socrático</strong> consiste en hacer preguntas intencionadas que ayudan a la persona a descubrir por sí misma la verdad, en vez de imponerla.
             </p>
             
             <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
               <p className="mb-2"><strong>Definición:</strong> No es un interrogatorio policial, sino un "parto del alma" (<em>maieutiké</em>). El consejero es la partera; ayuda a que nazca lo que ya está dentro.</p>
             </div>

             <h4 className="font-bold text-scholar-900 mt-2">El Maestro de las Preguntas (Jesús)</h4>
             <p className="text-sm text-slate-600 mb-2">Más de 200 veces en los Evangelios, Jesús respondió con preguntas:</p>
             <ul className="list-disc pl-5 space-y-1 text-slate-800">
               <li>“¿Quién dices tú que soy yo?” (Mt 16:15)</li>
               <li>“¿Qué está escrito en la ley? ¿Cómo lees?” (Lc 10:26)</li>
               <li>“¿Quieres ser sano?” (Jn 5:6)</li>
               <li>“¿Por qué me llamas bueno?” (Mc 10:18)</li>
             </ul>
          </div>
        )
      },
      {
        id: 'hum-4',
        title: '¿Por qué es tan poderoso?',
        content: (
          <div className="space-y-6">
             <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden text-sm">
                <table className="w-full text-left">
                   <thead className="bg-scholar-900 text-white">
                      <tr>
                        <th className="p-3">Efecto Socrático</th>
                        <th className="p-3">Lo que evita</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      <tr>
                         <td className="p-3">La persona se convence sola → mayor impacto</td>
                         <td className="p-3 text-slate-500">Que diga "tú me estás juzgando"</td>
                      </tr>
                      <tr>
                         <td className="p-3">Baja las defensas</td>
                         <td className="p-3 text-slate-500">Que se cierre o ponga a la defensiva</td>
                      </tr>
                      <tr>
                         <td className="p-3">El Espíritu usa su propia voz</td>
                         <td className="p-3 text-slate-500">Que sienta solo la voz humana del consejero</td>
                      </tr>
                   </tbody>
                </table>
             </div>
             
             <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2"><HelpCircle size={18}/> Reglas Prácticas</h4>
                <ol className="list-decimal pl-5 space-y-1 text-amber-900 text-sm">
                   <li>Preguntas abiertas (no de Sí/No).</li>
                   <li>Honestas y amorosas (nunca sarcásticas).</li>
                   <li>Objetivo: Que se vea en el espejo de la Palabra.</li>
                   <li>Siempre termina llevando a un texto bíblico.</li>
                   <li><strong>Silencio</strong> después de preguntar → deja que el Espíritu trabaje.</li>
                </ol>
             </div>
          </div>
        )
      },
      {
        id: 'hum-5',
        title: 'Ejemplos Reales por Pecado',
        content: (
          <div className="space-y-4 text-sm">
             <div className="grid grid-cols-1 gap-3">
                
                {/* Mentira */}
                <div className="bg-white p-3 rounded border border-slate-200 shadow-sm">
                   <div className="flex justify-between mb-1">
                      <span className="font-bold text-red-600">Mentira "Blanca"</span>
                      <span className="text-slate-400 text-xs">Apo 21:8</span>
                   </div>
                   <p className="italic text-slate-600 mb-2">"Yo no soy tan malo..."</p>
                   <p className="font-medium text-scholar-900">¿Qué pasaría si Dios tratara nuestras “mentiras blancas” con el mismo estándar con que nosotros las tratamos?</p>
                </div>

                {/* Porno */}
                <div className="bg-white p-3 rounded border border-slate-200 shadow-sm">
                   <div className="flex justify-between mb-1">
                      <span className="font-bold text-red-600">Pornografía</span>
                      <span className="text-slate-400 text-xs">Salmo 101:3</span>
                   </div>
                   <p className="italic text-slate-600 mb-2">"Todo el mundo lo hace..."</p>
                   <p className="font-medium text-scholar-900">Si Jesús estuviera sentado aquí viendo contigo lo que ves, ¿te sentirías cómodo?</p>
                </div>

                {/* Enojo */}
                <div className="bg-white p-3 rounded border border-slate-200 shadow-sm">
                   <div className="flex justify-between mb-1">
                      <span className="font-bold text-red-600">Enojo</span>
                      <span className="text-slate-400 text-xs">Santiago 1:20</span>
                   </div>
                   <p className="italic text-slate-600 mb-2">"Tengo razón de estarlo..."</p>
                   <p className="font-medium text-scholar-900">¿Crees que tu enojo está produciendo la justicia que Dios quiere en esta situación?</p>
                </div>
                
                 {/* Ansiedad */}
                 <div className="bg-white p-3 rounded border border-slate-200 shadow-sm">
                   <div className="flex justify-between mb-1">
                      <span className="font-bold text-red-600">Ansiedad</span>
                      <span className="text-slate-400 text-xs">Mateo 6:25-34</span>
                   </div>
                   <p className="italic text-slate-600 mb-2">"Estoy muy ansioso por el futuro..."</p>
                   <p className="font-medium text-scholar-900">¿De qué manera concreta estás demostrando con tu ansiedad que confías plenamente en que Dios cuida de ti?</p>
                </div>

             </div>
          </div>
        )
      },
      {
        id: 'hum-6',
        title: 'Caso de Estudio Completo',
        content: (
          <div className="space-y-4">
             <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-400">
                <p className="text-sm text-slate-500 font-bold uppercase mb-1">Situación</p>
                <p>Varón de 35 años, casado. Lleva 8 meses viendo pornografía.</p>
                <p className="italic mt-2">"Pastor, no es tan grave... muchos lo hacen y no pasa nada."</p>
             </div>

             <div className="space-y-3 pl-4 border-l-2 border-royal-200">
                <div>
                   <span className="text-royal-600 font-bold text-xs uppercase">Tú (Consejero)</span>
                   <p className="text-slate-800">Hermano, te agradezco la sinceridad. Déjame hacerte una pregunta... Si tu hija de 12 años dentro de unos años te dijera exactamente lo mismo que tú me estás diciendo ahora... ¿qué le responderías tú como papá?</p>
                </div>
                <div className="py-2">
                   <span className="text-slate-400 text-xs italic">... Silencio ...</span>
                </div>
                <div>
                   <span className="text-slate-600 font-bold text-xs uppercase">Varón</span>
                   <p className="text-slate-800">Le diría que está mal.</p>
                </div>
                <div>
                   <span className="text-royal-600 font-bold text-xs uppercase">Tú (Consejero)</span>
                   <p className="text-slate-800">¿Ves? Ya sabes la respuesta. Escuchemos juntos lo que dice Job 31:1...</p>
                </div>
             </div>

             <div className="bg-scholar-900 text-white p-3 rounded text-center text-sm font-medium">
                "Nunca le digas a una persona lo que ya puede descubrir sola con una buena pregunta y la Palabra abierta."
             </div>
          </div>
        )
      }
    ]
  },

  // --- PRÁCTICA Y DINÁMICAS (Antes Teología) ---
  [Section.THEOLOGY]: {
    id: Section.THEOLOGY,
    title: "Práctica y Dinámicas",
    slides: [
      {
        id: 'theo-1',
        title: 'Dinámica 1: "El método Natán"',
        content: (
          <div className="space-y-4">
             <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-bold text-amber-800 mb-2">Objetivo</h4>
                <p className="text-sm text-amber-900">Aprender a confrontar pecado grave sin decirlo directamente, usando una historia/parábola para que la persona se juzgue sola (como en 2 Samuel 12).</p>
             </div>

             <div className="bg-white p-4 rounded shadow-sm border border-slate-100">
                <h5 className="font-bold text-sm uppercase text-slate-500 mb-2">Reglas:</h5>
                <ul className="list-disc pl-4 space-y-2 text-sm">
                   <li>NO puedes mencionar directamente el pecado.</li>
                   <li>Primero cuentas una historia corta de un tercero.</li>
                   <li>Haces preguntas para que "David" (el aconsejado) juzgue a ese personaje.</li>
                   <li>Solo al final revelas: <strong>"¡Tú eres ese hombre!"</strong>.</li>
                </ul>
             </div>

             <div className="text-sm italic text-slate-500">
                Ejemplos para practicar: Robo en el trabajo, Relación emocional con compañera, Chisme contra líderes, Falta de perdón.
             </div>
          </div>
        )
      },
      {
        id: 'theo-2',
        title: 'Dinámica 2: "Del Bisturí a la Venda"',
        content: (
          <div className="space-y-6">
             <div className="flex justify-around mb-4">
                 <div className="text-center p-3 bg-red-50 rounded-lg w-1/2 mr-2">
                    <Scissors className="mx-auto text-red-500 mb-1"/>
                    <p className="font-bold text-red-800 text-sm">El Bisturí</p>
                    <p className="text-xs text-red-600">Confrontación (Ley)</p>
                 </div>
                 <div className="text-center p-3 bg-green-50 rounded-lg w-1/2 ml-2">
                    <Heart className="mx-auto text-green-500 mb-1"/>
                    <p className="font-bold text-green-800 text-sm">La Venda</p>
                    <p className="text-xs text-green-600">Restauración (Gracia)</p>
                 </div>
             </div>

             <p className="font-bold text-center text-scholar-900">
                Objetivo: nunca dejar a la persona solo con la ley; siempre cerrar con el evangelio.
             </p>

             <div className="bg-white border border-slate-200 rounded-lg overflow-hidden text-sm">
                <table className="w-full text-left">
                   <thead className="bg-slate-100">
                      <tr>
                         <th className="p-2">Confrontación</th>
                         <th className="p-2">Gracia</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      <tr>
                         <td className="p-2">Mateo 5:28 (Adulterio corazón)</td>
                         <td className="p-2">1 Juan 1:9 (Fiel para perdonar)</td>
                      </tr>
                      <tr>
                         <td className="p-2">Job 31:1 (Pacto ojos)</td>
                         <td className="p-2">Salmo 103:12 (Lejos como oriente)</td>
                      </tr>
                      <tr>
                         <td className="p-2">Hebreos 4:13 (Desnudos)</td>
                         <td className="p-2">Miqueas 7:18 (Sepulta pecados)</td>
                      </tr>
                   </tbody>
                </table>
             </div>
          </div>
        )
      },
      {
        id: 'theo-3',
        title: 'Conclusión y Tarea',
        content: (
          <div className="space-y-6">
             <div className="bg-scholar-900 text-white p-6 rounded-xl text-center">
               <p className="text-xl font-serif italic">"La voz del consejero puede ser ignorada, pero la voz de la Palabra es ineludible."</p>
               <p className="mt-2 text-sm opacity-80">El objetivo no es que se vayan aplastados, sino a los pies de Cristo.</p>
             </div>

             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <h4 className="font-bold text-royal-600 mb-4 uppercase tracking-widest text-sm">Tarea para la Casa</h4>
               <ul className="space-y-3 text-slate-700 text-sm">
                 <li className="flex gap-3">
                   <span className="font-bold text-royal-500">1.</span>
                   <span>Armar una lista personal de 15 pasajes clave para convicción (con aplicación práctica).</span>
                 </li>
                 <li className="flex gap-3">
                   <span className="font-bold text-royal-500">2.</span>
                   <span>Leer Hebreos 4:12-16 y escribir 1 página: "¿Cómo me anima este pasaje a confiar en la Palabra más que en mis palabras?"</span>
                 </li>
                 <li className="flex gap-3">
                   <span className="font-bold text-royal-500">3.</span>
                   <span>Memorizar Santiago 1:22-25 y Gálatas 6:1.</span>
                 </li>
               </ul>
             </div>
             
             <div className="bg-slate-50 p-3 rounded text-center text-xs text-slate-500 italic">
               Frases útiles: "Mira lo que dice Dios aquí...", "¿Qué te parece si vemos qué dice la Biblia?"
             </div>
          </div>
        )
      }
    ],
    quiz: [
      {
        id: 3,
        question: "En la dinámica del 'Bisturí y la Venda', ¿qué representa la Venda?",
        options: ["Ignorar el pecado", "Pasajes de Gracia y Restauración (Evangelio)", "Cambiar de tema", "Juzgar a la persona"],
        correctIndex: 1
      }
    ]
  }
};