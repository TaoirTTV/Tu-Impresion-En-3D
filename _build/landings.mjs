// Páginas de aterrizaje por servicio y por municipio.
// Cada página tiene contenido propio (nada de copiar y cambiar el nombre de la ciudad).
import { NAME, PHONE, EMAIL } from './lib.mjs';

// Escalera de precios de llaveros (hasta 4 colores): [unidades, total en €].
export const LLAVEROS_TIERS = [[100, 100], [250, 225], [500, 400], [1000, 700]];
export const eur = (n) => `${n.toLocaleString('es-ES', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })} €`;
const tiersText = LLAVEROS_TIERS.map(([q, t]) => `${q} llaveros, ${eur(t)} (${eur(t / q)}/ud)`).join('; ');

export const LANDINGS = [
    // ------------------------------------------------------------------
    // MERCHANDISING
    // ------------------------------------------------------------------
    {
        slug: 'merchandising-personalizado-tarragona',
        crumb: 'Merchandising personalizado',
        active: '/merchandising-personalizado-tarragona.html',
        title: 'Merchandising personalizado en Tarragona impreso en 3D',
        description: 'Merchandising impreso en 3D en Tarragona: llaveros con logo, trofeos, imanes, expositores y regalos de empresa para clubes y eventos. Desde 1 unidad.',
        h1: 'Merchandising personalizado en Tarragona',
        lead: 'Llaveros con logo, trofeos, imanes, soportes, figuras y regalos corporativos impresos en 3D con la imagen de tu marca. Diseñados y fabricados en nuestro taller de Tarragona, desde una unidad hasta series para ferias y eventos.',
        serviceType: 'Merchandising personalizado',
        waText: 'Hola, quiero presupuesto de merchandising personalizado',
        intro: {
            heading: 'Merchandising que no se parece al de nadie',
            text: 'El merchandising de catálogo es igual para todas las empresas: el mismo bolígrafo con otro logo. Con la impresión 3D el producto tiene la forma de tu marca. Modelamos tu logo, tu mascota o tu producto en 3D y lo convertimos en objetos útiles que tus clientes se quedan.',
            points: [
                'Diseño a partir de tu logo (PNG, SVG o PDF) incluido en el presupuesto.',
                'Formas, colores y textos totalmente a medida.',
                'Pedidos pequeños sin mínimos absurdos: desde 1 unidad.',
                'Precio por unidad más bajo cuanto mayor es la serie.',
                'Fabricación local en Tarragona: hablas con quien lo diseña e imprime.',
            ],
            image: ['llaveros-personalizados-3d', 'Caja de madera con llaveros personalizados con logo impresos en 3D en Tarragona'],
        },
        cardsHeading: 'Qué merchandising podemos fabricar',
        cardsLead: 'Algunas ideas de productos personalizados con tu marca. Si tienes otra en mente, pregúntanos.',
        cards: [
            ['gift', 'Llaveros con logo', 'El clásico que siempre funciona: con la forma de tu logo, en varios colores y con texto.', '/producto-llaveros-personalizados.html'],
            ['sparkles', 'Trofeos y medallas', 'Para torneos, competiciones internas, premios escolares o eventos de empresa.', '/producto-trofeos-personalizados.html'],
            ['type', 'Logos y letras de mostrador', 'Tu logo en 3D para el mostrador, el escaparate, un stand o la recepción.', '/producto-logo-imagen.html'],
            ['box', 'Expositores y soportes', 'Soportes de producto, porta folletos, porta tarjetas y displays con tu marca.', null],
            ['pin', 'Imanes y posavasos', 'Detalles económicos para repartir en ferias, hostelería y comercios.', null],
            ['hand', 'Antiestrés con logo', 'Conos y bolas antiestrés personalizados: un regalo de oficina que no acaba en el cajón.', '/producto-pack-antiestres.html'],
        ],
        works: [
            ['/producto-llaveros-personalizados.html', 'llaveros-personalizados-3d', 'Llaveros personalizados impresos en 3D', 'Llaveros personalizados'],
            ['/producto-trofeos-personalizados.html', 'trofeo-personalizado-3d-1', 'Trofeo personalizado con logo de academia impreso en 3D', 'Trofeos con logo'],
            ['/producto-logo-imagen.html', 'letras-personalizadas-3d', 'Letras corpóreas de un club impresas en 3D', 'Letras y logos 3D'],
            ['/producto-llaveros-spotify.html', 'llaveros-spotify-3d', 'Llaveros con código de Spotify impresos en 3D', 'Llaveros Spotify'],
        ],
        audience: {
            heading: 'Para quién hacemos merchandising',
            items: [
                ['Empresas y comercios', 'Regalos para clientes, kits de bienvenida para empleados, ferias, inauguraciones y aniversarios.'],
                ['Clubes y academias', 'Llaveros y trofeos con el escudo para jugadores, socios, campus y torneos.'],
                ['Eventos', 'Bodas, comuniones, congresos, despedidas y fiestas: detalles para invitados con nombres y fecha.'],
                ['Turismo y hostelería', 'Recuerdos con la imagen de tu restaurante, hotel o apartamento, y llaveros identificativos para llaves.'],
            ],
        },
        faqs: [
            ['¿Cuál es el pedido mínimo de merchandising?', 'No hay un mínimo estricto: podemos fabricar desde una sola unidad para validar el diseño. En series de 25, 50, 100 o más unidades el precio por pieza baja bastante.'],
            ['¿Cuánto cuesta el merchandising impreso en 3D?', 'Depende del tamaño, el número de colores, la cantidad y si hay que diseñar el modelo. Un llavero pequeño en serie cuesta mucho menos que una pieza única. Pásanos el logo, la cantidad y la fecha y te damos un precio cerrado sin compromiso. Más información en nuestra <a href="/blog/cuanto-cuesta-imprimir-en-3d.html">guía de precios de impresión 3D</a>.'],
            ['¿Qué necesito para encargar merchandising con mi logo?', 'Tu logo en la mejor calidad que tengas (SVG o PDF vectorial es ideal; PNG con fondo transparente también sirve), la cantidad, el tamaño aproximado, los colores y la fecha en la que lo necesitas.'],
            ['¿En cuánto tiempo está listo?', 'Los pedidos pequeños suelen estar en pocos días. Para series grandes o fechas fijas (ferias, eventos, bodas) te damos un plazo concreto con el presupuesto; avísanos con antelación y lo planificamos.'],
            ['¿Entregáis fuera de Tarragona?', 'Sí. Entregamos en Tarragona, Reus, Salou, Cambrils y el resto del Camp de Tarragona, y enviamos a cualquier punto de España.'],
        ],
        related: [
            ['Llaveros personalizados', '/producto-llaveros-personalizados.html'],
            ['Trofeos personalizados', '/producto-trofeos-personalizados.html'],
            ['Logos y letras corpóreas para negocios', '/blog/logos-y-letras-3d-para-negocios.html'],
            ['Cómo pedir trofeos para tu club o evento', '/blog/trofeos-personalizados-impresos-en-3d.html'],
        ],
        priority: '0.9',
    },

    // ------------------------------------------------------------------
    // LLAVEROS AL POR MAYOR (pedidos de 100, 500, 1000+ unidades)
    // ------------------------------------------------------------------
    {
        slug: 'llaveros-personalizados-al-por-mayor',
        crumb: 'Llaveros al por mayor',
        active: '/merchandising-personalizado-tarragona.html',
        title: 'Fábrica de llaveros personalizados al por mayor · Tarragona',
        description: 'Fábrica de llaveros personalizados en Tarragona para empresas de Reus, Salou, Cambrils y toda España: 100 llaveros con logo por 100 € y 1000 por 700 €.',
        h1: 'Llaveros personalizados al por mayor: de 100 a miles de unidades',
        lead: `Somos un taller de impresión 3D en Tarragona especializado en fabricar llaveros personalizados en serie. Hacemos pedidos de 100, 250, 500, 1000 o más llaveros con tu logo, escudo o nombre, con diseño a medida, muestra antes de producir y entrega en Tarragona, Reus, Salou, Cambrils y el resto del Camp de Tarragona, o envío a cualquier punto de España.`,
        serviceType: 'Fabricación de llaveros personalizados al por mayor',
        waText: 'Hola, quiero presupuesto de llaveros personalizados en cantidad. Unidades: ',
        intro: {
            heading: 'Una fábrica de llaveros sin moldes ni importaciones',
            text: 'Los llaveros de catálogo (metal, PVC, metacrilato) suelen fabricarse fuera, con moldes, mínimos altos y semanas de espera. Nosotros los imprimimos en 3D en Tarragona: no hay molde, así que el llavero puede tener la forma exacta de tu logo, cambiar de diseño entre lotes y repetirse cuando lo necesites.',
            points: [
                'Pedidos de 100 a varios miles de llaveros iguales o con variantes (nombres, números, colores).',
                'Diseño del modelo 3D a partir de tu logo incluido en el presupuesto.',
                'Muestra física antes de fabricar toda la serie.',
                'Precio por llavero más bajo cuanto mayor es la cantidad.',
                'Fecha de entrega cerrada con el presupuesto, pensada para tu evento o feria.',
                'Fabricación local: hablas directamente con quien diseña y produce.',
            ],
            image: ['llaveros-personalizados-3d', 'Lote de llaveros personalizados con logo fabricados al por mayor en Tarragona'],
        },
        pricing: {
            heading: 'Precios de llaveros personalizados por cantidad',
            lead: 'Llaveros con tu logo, escudo o texto en hasta 4 colores. Cuantos más pides, menos cuesta cada uno.',
            tiers: LLAVEROS_TIERS,
            note: 'Diseño del modelo a partir de tu logo incluido. <strong>También hacemos llaveros de más de 4 colores</strong>: ese presupuesto se pide aparte, igual que los tamaños grandes o los pedidos de más de 1000 unidades. Escríbenos y te damos precio cerrado.',
        },
        cardsHeading: 'Pedidos de llaveros que fabricamos',
        cardsLead: 'Estos son los encargos en cantidad más habituales. Si el tuyo es distinto, cuéntanoslo.',
        cards: [
            ['building', 'Llaveros con logo para empresas', 'Regalo para clientes, ferias, congresos, inauguraciones, aniversarios y kits de bienvenida de empleados. De 100 a 1000+ unidades.', null],
            ['shield', 'Llaveros con escudo de club', 'Para todos los jugadores y socios de un club, campus de verano, torneos, peñas y collas castelleras.', null],
            ['sparkles', 'Detalles para bodas y comuniones', 'Llaveros con nombres y fecha para 80, 150 o 300 invitados, iguales o con el nombre de cada invitado.', null],
            ['pen', 'Colegios, AMPA y graduaciones', 'Recuerdos de fin de curso, graduaciones, viajes de estudios y aniversarios de escuela, con el nombre de cada alumno si hace falta.', null],
            ['pin', 'Souvenirs y turismo', 'Llaveros con siluetas y nombres de la Costa Daurada para tiendas de recuerdos, hoteles y apartamentos turísticos, con reposiciones cuando se agotan.', null],
            ['zap', 'Fiestas, festivales y eventos', 'Fiestas mayores, carreras populares, festivales, despedidas y eventos solidarios: el recuerdo que se llevan los asistentes.', null],
        ],
        works: [
            ['/producto-llaveros-personalizados.html', 'llaveros-personalizados-3d', 'Llaveros personalizados con logo impresos en 3D', 'Llaveros con logo'],
            ['/producto-llaveros-spotify.html', 'llaveros-spotify-3d', 'Llaveros con código de Spotify impresos en 3D', 'Llaveros Spotify'],
            ['/producto-trofeos-personalizados.html', 'trofeo-personalizado-3d-1', 'Trofeo personalizado con logo de academia impreso en 3D', 'Trofeos para el mismo evento'],
            ['/merchandising-personalizado-tarragona.html', 'letras-personalizadas-3d', 'Letras corpóreas de un club impresas en 3D', 'Más merchandising'],
        ],
        audience: {
            heading: 'Para quién fabricamos llaveros en cantidad',
            items: [
                ['Empresas y marcas', 'Departamentos de marketing, comerciales, franquicias, concesionarios, inmobiliarias, gimnasios y empresas del polígono que reparten merchandising con su logo.'],
                ['Agencias y organizadores', 'Agencias de eventos, de marketing y de regalo promocional que necesitan un proveedor local de llaveros personalizados en serie.'],
                ['Clubes, colegios y entidades', 'Clubes deportivos, escuelas, AMPA, universidades, asociaciones, ayuntamientos y comisiones de fiestas.'],
                ['Tiendas y turismo', 'Tiendas de souvenirs, hoteles, campings, apartamentos turísticos y comercios que venden o regalan llaveros con su marca.'],
            ],
        },
        faqs: [
            ['¿Dónde hacer llaveros personalizados para mi empresa en Tarragona, Reus, Salou o Cambrils?', `En ${NAME}, taller de impresión 3D en Tarragona: fabricamos llaveros con el logo de tu empresa desde 100 unidades (100 €) hasta miles (1000 por 700 €), con diseño incluido y muestra antes de producir. Los entregamos en Tarragona, Reus, Salou, Cambrils, Vila-seca, Valls, Torredembarra o El Vendrell, y los enviamos a cualquier punto de España. Pide presupuesto por WhatsApp (${PHONE}) o a ${EMAIL}.`],
            ['¿Dónde puedo encargar 100 llaveros personalizados en Tarragona?', `En ${NAME}, un taller de impresión 3D en Tarragona que fabrica llaveros personalizados al por mayor. Envíanos tu logo, la cantidad y la fecha por WhatsApp (${PHONE}) o a ${EMAIL} y te damos diseño, precio cerrado y plazo sin compromiso.`],
            ['¿Fabricáis pedidos de 500 o 1000 llaveros?', 'Sí. Fabricamos series de cientos y de miles de llaveros. Para pedidos grandes planificamos la producción por lotes y te damos una fecha de entrega concreta con el presupuesto.'],
            ['¿Cuánto cuestan 100, 500 o 1000 llaveros personalizados?', `Con hasta 4 colores: ${tiersText}. El diseño a partir de tu logo está incluido. También hacemos llaveros de más de 4 colores; ese presupuesto se pide aparte, igual que los pedidos de más de 1000 unidades.`],
            ['¿Puedo ver una muestra antes de fabricar todos los llaveros?', 'Sí. Primero te enseñamos el diseño en 3D y, antes de producir la serie, fabricamos una muestra física para que compruebes tamaño, colores y acabado.'],
            ['¿Cuánto tardáis en fabricar un pedido grande de llaveros?', 'Te damos un plazo exacto con el presupuesto según la cantidad y el diseño. Para ferias, bodas o eventos con fecha fija, avísanos cuanto antes: con margen podemos asumir series de miles de unidades.'],
            ['¿Podéis personalizar cada llavero con un nombre distinto?', 'Sí. En la misma serie podemos cambiar el nombre, el número o el color de cada llavero: por ejemplo, el nombre de cada invitado de una boda o de cada jugador de un club.'],
            ['¿Por qué llaveros impresos en 3D y no de metal o PVC?', 'Porque no necesitan molde: el llavero tiene la forma exacta de tu logo, en relieve y con varios colores, se fabrica cerca y se puede repetir o modificar sin volver a pagar un molde. Son ligeros y resistentes (PLA o PETG).'],
            ['¿Enviáis llaveros al por mayor fuera de Tarragona?', 'Sí. Entregamos en Tarragona, Reus, Salou, Cambrils y el resto de la provincia, y enviamos pedidos a Barcelona, Lleida, Girona, Castellón, Valencia y cualquier punto de España.'],
        ],
        related: [
            ['Llaveros personalizados por unidades', '/producto-llaveros-personalizados.html'],
            ['Merchandising personalizado', '/merchandising-personalizado-tarragona.html'],
            ['Trofeos personalizados', '/producto-trofeos-personalizados.html'],
            ['Precios de impresión 3D', '/blog/cuanto-cuesta-imprimir-en-3d.html'],
        ],
        priority: '0.9',
    },

    // ------------------------------------------------------------------
    // REUS
    // ------------------------------------------------------------------
    {
        slug: 'impresion-3d-reus',
        crumb: 'Impresión 3D en Reus',
        city: 'Reus',
        title: 'Impresión 3D en Reus | Piezas a medida, llaveros y merchandising',
        description: 'Impresión 3D para Reus: piezas a medida, repuestos, prototipos, llaveros, trofeos y merchandising con tu logo. Taller a 15 minutos, en Tarragona.',
        h1: 'Impresión 3D en Reus',
        lead: `Si buscas dónde imprimir en 3D en Reus, nuestro taller está en Tarragona, a unos 15 minutos. Imprimimos tus archivos, diseñamos piezas desde una foto y fabricamos merchandising para comercios, empresas y clubes de Reus.`,
        serviceType: 'Impresión 3D',
        waText: 'Hola, soy de Reus y quiero presupuesto de impresión 3D',
        intro: {
            heading: 'Un taller de impresión 3D cerca de Reus',
            text: 'Reus tiene mucho comercio, mucha pequeña empresa y mucho club deportivo, y eso es justo lo que más nos piden: piezas que ya no se venden, prototipos, rótulos y detalles con logo. Lo hablamos todo por WhatsApp, así que no hace falta que te desplaces: nos mandas fotos o el archivo y te damos precio y plazo.',
            points: [
                'Presupuesto por WhatsApp con fotos o archivo, sin desplazarte.',
                'Entrega acordada en Reus o envío a domicilio.',
                'Piezas sueltas y series cortas para negocios.',
                'Diseño 3D incluido si no tienes el modelo.',
            ],
            image: ['logo-personalizado-impreso-3d', 'Logo de empresa impreso en 3D en blanco sobre pared, similar a los que hacemos para negocios de Reus'],
        },
        cardsHeading: 'Lo que más nos piden desde Reus',
        cards: [
            ['wrench', 'Repuestos y piezas a medida', 'Clips, soportes, tapas, ruedas o piezas de maquinaria ligera que ya no se fabrican.', '/blog/piezas-de-repuesto-impresas-en-3d.html'],
            ['building', 'Piezas para comercios', 'Expositores, porta precios, señalética y soportes para el escaparate de tu tienda.', '/info.html#repuestos'],
            ['type', 'Logos y letras corpóreas', 'Rótulos 3D para locales, gimnasios y oficinas, también retroiluminados.', '/producto-logo-imagen.html'],
            ['gift', 'Llaveros y merchandising', 'Llaveros con logo y regalos de empresa para clientes, ferias y eventos.', '/merchandising-personalizado-tarragona.html'],
            ['sparkles', 'Trofeos para clubes', 'Trofeos con el escudo del club para torneos, campus y fiestas de final de temporada.', '/producto-trofeos-personalizados.html'],
            ['zap', 'Prototipos', 'Prototipos funcionales para emprendedores e industria antes de fabricar en serie.', '/info.html#prototipos'],
        ],
        faqs: [
            ['¿Tenéis tienda física en Reus?', `No: nuestro taller está en Tarragona, a unos 15 minutos de Reus. Trabajamos por WhatsApp (${PHONE}) y email (${EMAIL}), así que puedes encargarlo todo sin desplazarte. La entrega la acordamos contigo o te lo enviamos.`],
            ['¿Cuánto cuesta imprimir en 3D en Reus?', 'Lo mismo que en Tarragona: depende del tamaño, el material, la cantidad y si hay que diseñar el modelo. Te damos un precio cerrado antes de empezar. Consulta nuestra <a href="/blog/cuanto-cuesta-imprimir-en-3d.html">guía de precios</a>.'],
            ['¿Podéis replicar una pieza rota si no tengo el archivo?', 'Sí. Nos envías fotos con medidas (o la pieza) y la modelamos en 3D. Muchas veces la reforzamos para que no se vuelva a romper.'],
            ['¿Dónde hacer llaveros personalizados para mi empresa en Reus?', `Los fabricamos en nuestro taller de Tarragona, a 15 minutos de Reus, y te los llevamos o los recoges: desde 100 llaveros con tu logo por 100 € hasta 1000 por 700 €, con diseño incluido. Mira los <a href="/llaveros-personalizados-al-por-mayor.html">llaveros personalizados al por mayor</a>.`],
            ['¿Hacéis llaveros o trofeos para clubes de Reus?', 'Sí, para clubes, escuelas, academias y asociaciones. Desde pocas unidades hasta series para torneos.'],
        ],
        priority: '0.7',
    },

    // ------------------------------------------------------------------
    // SALOU
    // ------------------------------------------------------------------
    {
        slug: 'impresion-3d-salou',
        crumb: 'Impresión 3D en Salou',
        city: 'Salou',
        title: 'Impresión 3D en Salou | Merchandising, llaveros y piezas a medida',
        description: 'Impresión 3D para Salou y La Pineda: merchandising y llaveros para hoteles y hostelería, señalética, piezas a medida y regalos. Taller en Tarragona.',
        h1: 'Impresión 3D en Salou',
        lead: 'Damos servicio de impresión 3D a Salou y La Pineda desde nuestro taller en Tarragona. Trabajamos mucho con negocios turísticos: llaveros para apartamentos, señalética, soportes para cartas y recuerdos con la imagen de tu marca.',
        serviceType: 'Impresión 3D',
        waText: 'Hola, tengo un negocio en Salou y quiero presupuesto de impresión 3D',
        intro: {
            heading: 'Impresión 3D pensada para negocios turísticos',
            text: 'En Salou la temporada lo marca todo: hay que tener las cosas listas antes de que lleguen los visitantes. Con la impresión 3D no dependes de pedidos mínimos enormes ni de fábricas lejanas: diseñamos tu pieza, te la enseñamos y la fabricamos en Tarragona en pocos días.',
            points: [
                'Llaveros identificativos para apartamentos turísticos y hoteles.',
                'Señalética, números y soportes para mesas y cartas.',
                'Recuerdos y merchandising con la imagen de tu negocio.',
                'Repuestos para equipamiento que ya no se encuentra.',
            ],
            image: ['llaveros-spotify-3d', 'Llaveros de colores impresos en 3D, como los que hacemos para negocios de Salou'],
        },
        cardsHeading: 'Qué imprimimos para Salou y La Pineda',
        cards: [
            ['gift', 'Llaveros para alojamientos', 'Llaveros con el nombre del apartamento, el número de habitación o tu logo, fáciles de identificar.', '/producto-llaveros-personalizados.html'],
            ['type', 'Logos y rótulos', 'Logos 3D para la fachada interior, la recepción o la barra, también con luz LED.', '/producto-logo-imagen.html'],
            ['building', 'Hostelería', 'Números de mesa, soportes para códigos QR, porta cartas y expositores.', null],
            ['sparkles', 'Merchandising y recuerdos', 'Detalles con tu marca para clientes y eventos, en pocas unidades o en serie.', '/merchandising-personalizado-tarragona.html'],
            ['wrench', 'Piezas y repuestos', 'Piezas para mobiliario, persianas, electrodomésticos o maquinaria ligera.', '/blog/piezas-de-repuesto-impresas-en-3d.html'],
            ['hand', 'Regalos personalizados', 'Fotos en relieve, escudos con nombre, porta alianzas y más en nuestra tienda.', '/tienda.html'],
        ],
        faqs: [
            ['¿Dónde puedo imprimir en 3D cerca de Salou?', `Nuestro taller está en Tarragona, a unos 15 minutos de Salou. Encargas por WhatsApp (${PHONE}) o email y acordamos la entrega o te lo enviamos.`],
            ['¿Dónde hacer llaveros personalizados para mi empresa en Salou?', `En nuestro taller de Tarragona, a 15 minutos de Salou: llaveros con el logo de tu hotel, tienda o empresa desde 100 unidades por 100 € (1000 por 700 €), diseño incluido y entrega en Salou. Mira los <a href="/llaveros-personalizados-al-por-mayor.html">llaveros personalizados al por mayor</a>.`],
            ['¿Hacéis llaveros para apartamentos turísticos?', 'Sí. Llaveros con el nombre o número del apartamento, el logo de la empresa gestora o el color que elijas. Desde pocas unidades.'],
            ['¿Podéis tenerlo listo antes de la temporada?', 'Sí, si nos avisas con tiempo. Al darte el presupuesto te indicamos el plazo exacto; para series grandes, mejor encargarlas con unas semanas de margen.'],
            ['¿Qué material aguanta mejor al sol y la humedad?', 'Para exterior o zonas húmedas recomendamos PETG, que resiste mejor los rayos UV y la humedad que el PLA. Más detalles en nuestra <a href="/blog/que-material-elegir-pla-petg-abs.html">guía de materiales</a>.'],
        ],
        priority: '0.7',
    },

    // ------------------------------------------------------------------
    // CAMBRILS
    // ------------------------------------------------------------------
    {
        slug: 'impresion-3d-cambrils',
        crumb: 'Impresión 3D en Cambrils',
        city: 'Cambrils',
        title: 'Impresión 3D en Cambrils | Repuestos, trofeos y regalos 3D',
        description: 'Impresión 3D para Cambrils: repuestos, accesorios náuticos sencillos, trofeos para regatas y clubes, logos 3D y regalos. Taller en Tarragona.',
        h1: 'Impresión 3D en Cambrils',
        lead: 'Imprimimos en 3D para particulares, restaurantes, clubes y empresas de Cambrils desde nuestro taller de Tarragona. Repuestos, piezas a medida, trofeos, logos y regalos personalizados, con diseño 3D incluido si no tienes el archivo.',
        serviceType: 'Impresión 3D',
        waText: 'Hola, soy de Cambrils y quiero presupuesto de impresión 3D',
        intro: {
            heading: 'De la idea a la pieza, sin salir de Cambrils',
            text: 'Nos mandas fotos, medidas o el archivo por WhatsApp, te enviamos el diseño y el precio, y cuando la pieza está lista acordamos la entrega o te la enviamos. Así de sencillo. Nos encargan desde un clip roto de una persiana hasta trofeos para una competición entera.',
            points: [
                'Diseño desde fotos, bocetos o la pieza original.',
                'PETG para piezas de exterior y ambiente marino.',
                'Trofeos y llaveros para clubes deportivos y náuticos.',
                'Envío o entrega acordada en Cambrils.',
            ],
            image: ['trofeo-personalizado-3d-3', 'Trofeo personalizado impreso en 3D con el nombre del club en la base'],
        },
        cardsHeading: 'Encargos habituales desde Cambrils',
        cards: [
            ['wrench', 'Repuestos del hogar', 'Piezas de persianas, muebles, electrodomésticos y jardín que ya no se encuentran.', '/blog/piezas-de-repuesto-impresas-en-3d.html'],
            ['zap', 'Accesorios a medida', 'Soportes, ganchos, tapas y adaptadores, también para la embarcación (piezas no estructurales).', '/info.html'],
            ['sparkles', 'Trofeos para clubes', 'Trofeos para regatas, torneos y competiciones con el logo del club.', '/producto-trofeos-personalizados.html'],
            ['building', 'Restaurantes y comercios', 'Números de mesa, soportes para QR, expositores y logos para el local.', '/producto-logo-imagen.html'],
            ['gift', 'Llaveros y merchandising', 'Llaveros con logo y detalles de empresa para clientes y eventos.', '/merchandising-personalizado-tarragona.html'],
            ['hand', 'Regalos personalizados', 'Fotos en relieve, escudos de fútbol con nombre, porta alianzas y más.', '/tienda.html'],
        ],
        faqs: [
            ['¿Hay servicio de impresión 3D en Cambrils?', `Damos servicio a Cambrils desde nuestro taller de Tarragona, a unos 20 minutos. Escríbenos por WhatsApp al ${PHONE} con fotos o el archivo y te damos presupuesto sin compromiso.`],
            ['¿Las piezas impresas en 3D aguantan el ambiente marino?', 'Para exterior y humedad usamos PETG, que resiste mejor el agua, la sal y el sol que el PLA. Para piezas que soportan cargas importantes o de seguridad no recomendamos la impresión 3D; te lo diremos con sinceridad.'],
            ['¿Dónde hacer llaveros personalizados para mi empresa en Cambrils?', `Los fabricamos en Tarragona, a 20 minutos de Cambrils, y te los entregamos allí: desde 100 llaveros con tu logo por 100 € hasta 1000 por 700 €, con diseño y muestra incluidos. Mira los <a href="/llaveros-personalizados-al-por-mayor.html">llaveros personalizados al por mayor</a>.`],
            ['¿Hacéis trofeos para clubes de Cambrils?', 'Sí. Diseñamos trofeos con el logo y los colores del club, para unidades sueltas o series de varios premios.'],
            ['¿Cuánto tarda un repuesto?', 'Una pieza sencilla puede estar en pocos días. Si hay que modelarla desde cero, te enseñamos el diseño antes de imprimir y te damos fecha concreta.'],
        ],
        priority: '0.7',
    },
];

// ----------------------------------------------------------------------
// Portada en catalán (/ca/)
// ----------------------------------------------------------------------
export const CA = {
    title: 'Impressió 3D a Tarragona | Peces a mida, clauers i marxandatge',
    description: "Servei d'impressió 3D a Tarragona: peces a mida, recanvis, prototips, clauers, trofeus i marxandatge amb el teu logo. Disseny 3D inclòs. Pressupost gratuït.",
    h1: 'Impressió 3D a Tarragona',
    lead: "Convertim les teves idees en peces reals: prototips, recanvis, logos, trofeus, clauers i regals personalitzats impresos en 3D. Si no tens l'arxiu, el dissenyem nosaltres.",
    services: [
        ['box', 'Impressió 3D per encàrrec', "Envia'ns el teu arxiu STL, 3MF o OBJ i l'imprimim amb el material i el color que necessitis."],
        ['pen', 'Disseny i modelatge 3D', 'Sense arxiu? El dissenyem a partir d’una foto, un esbós amb mides o la peça original.'],
        ['wrench', 'Peces de recanvi', 'Si s’ha trencat una peça que ja no venen, la repliquem o la millorem perquè torni a funcionar.'],
        ['zap', 'Prototipatge ràpid', 'Prototips funcionals i sèries curtes per a empreses i emprenedors.'],
        ['gift', 'Clauers i marxandatge', 'Clauers amb logo, trofeus i regals d’empresa per a negocis, clubs i esdeveniments.'],
        ['type', 'Logos i lletres corpòries', 'Rètols 3D per a locals, gimnasos i esdeveniments, fins i tot de més d’un metre i retroil·luminats.'],
    ],
    faqs: [
        ['On puc imprimir en 3D a Tarragona?', `A <strong>${NAME}</strong> oferim servei d'impressió 3D a Tarragona per a particulars i empreses. Escriu-nos per WhatsApp al ${PHONE} o per correu a ${EMAIL} i et donem pressupost sense compromís.`],
        ['Quant costa imprimir una peça en 3D?', 'Depèn de la mida, el material, el temps d’impressió, la quantitat i si cal dissenyar el model. Les peces petites poden costar pocs euros. Et donem un preu tancat abans d’imprimir.'],
        ['Feu clauers i marxandatge personalitzat?', 'Sí. Fem clauers amb logo o nom, trofeus, imants i regals d’empresa, des d’una unitat fins a sèries per a fires i esdeveniments.'],
        ['Necessito tenir l’arxiu 3D?', 'No. Si el tens (STL, 3MF, OBJ o STEP) l’imprimim directament; si no, el dissenyem a partir d’una foto, un esbós o la peça original.'],
        ['Feu enviaments fora de Tarragona?', 'Sí. Donem servei a Tarragona, Reus, Salou, Cambrils, Vila-seca, Valls, Torredembarra, el Vendrell i tot el Camp de Tarragona, i enviem a tot Espanya.'],
    ],
};
