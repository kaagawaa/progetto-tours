export const locales = ['en', 'it', 'fr', 'de', 'es'] as const;
export type Locale = (typeof locales)[number];

export const photo = {
  hero: '/user-images/vue.jpg',
  cart: '/user-images/golf.jpg',
  vatican: '/user-images/vatican.jpg',
  colosseum: '/user-images/colosseo.jpg',
  pantheon: '/user-images/pantheon.jpg',
  pantheonGuide: '/user-images/panteon.jpg',
  navona: '/user-images/navona.jpg',
  venezia: '/user-images/venizia.jpg',
  fountain: '/user-images/fontana.jpg',
  spanish: '/user-images/spanish-steps.jpg',
  bridge: '/user-images/bridge.jpg',
  logo: '/user-images/logo-progetto-tour-italy-roma.jpg'
};

export const languageChoices = ['English', 'Italiano', 'Français', 'Deutsch', 'Español'];
export const slots = Array.from({ length: 13 }, (_, i) => `${String(i + 9).padStart(2, '0')}:00`);
export const calc = (g: number, h: number) => g * h * 50;

export const tourTypes = {
  en: [
    { id: 'essential', name: 'Essential Tour', hours: '1 hour', description: 'A compact one-hour panoramic introduction to Rome for guests who want the classic highlights in a shorter format.' },
    { id: 'experience', name: 'Experience Tour', hours: '2+ hours', description: 'A longer and richer route designed for guests who want more atmosphere, more stories, more stops, and a fuller feeling of Rome.' }
  ],
  it: [
    { id: 'essential', name: 'Tour Essential', hours: '1 ora', description: 'Un’introduzione panoramica di un’ora per chi desidera scoprire i grandi classici di Roma in un formato più breve.' },
    { id: 'experience', name: 'Tour Experience', hours: '2+ ore', description: 'Un percorso più lungo e ricco per chi desidera più atmosfera, più racconti, più soste e una sensazione più completa di Roma.' }
  ],
  fr: [
    { id: 'essential', name: 'Tour Essentiel', hours: '1 heure', description: 'Une introduction panoramique d’une heure pour les visiteurs qui souhaitent découvrir les grands classiques de Rome dans un format plus court.' },
    { id: 'experience', name: 'Tour Expérience', hours: '2+ heures', description: 'Un parcours plus long et plus riche pour les visiteurs qui souhaitent plus d’ambiance, plus d’histoires, plus d’arrêts et une vision plus complète de Rome.' }
  ],
  de: [
    { id: 'essential', name: 'Essential Tour', hours: '1 Stunde', description: 'Eine kompakte einstündige Panorama-Einführung in Rom für Gäste, die die klassischen Höhepunkte in kürzerer Form erleben möchten.' },
    { id: 'experience', name: 'Experience Tour', hours: '2+ Stunden', description: 'Eine längere und intensivere Route für Gäste, die mehr Atmosphäre, mehr Geschichten, mehr Stopps und ein vollständigeres Rom-Erlebnis wünschen.' }
  ],
  es: [
    { id: 'essential', name: 'Tour Esencial', hours: '1 hora', description: 'Una introducción panorámica de una hora para los visitantes que desean descubrir los grandes clásicos de Roma en un formato más breve.' },
    { id: 'experience', name: 'Tour Experiencia', hours: '2+ horas', description: 'Un recorrido más largo y más rico para quienes desean más ambiente, más historias, más paradas y una sensación más completa de Roma.' }
  ]
} as const;

export const copy = {
  en: {
    brand: 'Progetto Tours', nav: ['Tours', 'Reserve', 'About', 'FAQ', 'Contact'], heroBadge: 'The joy of Rome by private golf cart', heroTitle: 'See Rome beautifully, comfortably, and in your own rhythm.', heroText: 'From the Vatican area and the Colosseum to the Pantheon, Piazza Navona, Piazza Venezia, Trevi Fountain, and the Spanish Steps, this website is designed to help visitors imagine the city before they even book.', langText: 'Website available in English, Italian, French, German and Spanish. Guests can also choose the preferred speaking language for the tour.', reserve: 'Reserve now', discover: 'Discover the route', bookingTitle: 'Fast reservation, premium feeling', bookingText: 'The reservation should feel simple and professional: just the booking name, email, date, time, guests, duration, language, and pickup details.', copyright: '© 2026 Progetto Tours. All rights reserved.',
    fullRome: 'Full Rome experience', fullRomeTitle: 'One reservation, a complete Rome highlights tour', fullRomeText: 'This tour is presented as one complete journey through Rome, with the main monuments and squares shown as highlights of the route and not as separate products to book.',
    essentialCard: 'The Essential Tour is designed as a one-hour panoramic introduction to the city, ideal for guests who want a shorter but elegant overview of Rome’s atmosphere and landmarks.',
    experienceCard: 'The Experience Tour is designed for two hours or more, giving more time for stories, photos, atmosphere, and a fuller feeling of Rome during the route.',
    reservationCard: 'The booking form now lets the guest choose the tour type and preferred tour language at the beginning, so both the Essential Tour and the Experience Tour can be reserved more clearly.',
    placesIncluded: 'Places included', placesTitle: 'Rome’s monuments, squares, and atmosphere in one route', placesText: 'The route can include the Vatican area, the Colosseum, the Pantheon, Piazza Navona, Piazza Venezia, Trevi Fountain, and the Spanish Steps, presented as one rich and memorable Rome experience.',
    easyBooking: 'Easy booking', easyBookingText: 'The website stays available in English, Italian, French, German, and Spanish, and the guest can also choose the preferred language for the tour itself during reservation.',
    tourHighlights: 'Tour highlights', completeRoute: 'The complete Rome route', completeRouteText: 'This page explains the main monuments and squares included in the overall Rome tour, helping the guest understand the character of the route before booking.',
    reserveFull: 'Reserve the full Rome tour', reserveComplete: 'Reserve the complete tour',
    reservation: 'Reservation', reservationPerson: 'Reservation person', email: 'Email', date: 'Date', time: 'Time', guests: 'Guests', language: 'Tour language', pickup: 'Pickup or meeting point', duration: 'Duration', continue: 'Continue', back: 'Back', continuePayment: 'Continue to payment', totalEstimate: 'Total estimate',
    stepEssential: '1. Essentials', stepExperience: '2. Experience', bookingReceived: 'Reservation received', paymentFailed: 'Payment not completed', successText: 'The production version should send a customer confirmation email and an admin notification after payment success.', failureText: 'The flow should allow the visitor to retry with minimal friction.'
  },
  it: {
    brand: 'Progetto Tours', nav: ['Tour', 'Prenota', 'Chi siamo', 'FAQ', 'Contatti'], heroBadge: 'La gioia di Roma in golf cart privata', heroTitle: 'Vivi Roma con bellezza, comodità e il tuo ritmo.', heroText: 'Dall’area del Vaticano e il Colosseo fino al Pantheon, Piazza Navona, Piazza Venezia, Fontana di Trevi e Piazza di Spagna, il sito è pensato per far immaginare la città al visitatore ancora prima della prenotazione.', langText: 'Sito disponibile in inglese, italiano, francese, tedesco e spagnolo. Gli ospiti possono anche scegliere la lingua preferita per parlare durante il tour.', reserve: 'Prenota ora', discover: 'Scopri il percorso', bookingTitle: 'Prenotazione veloce, sensazione premium', bookingText: 'La prenotazione deve essere semplice e professionale: solo nome, email, data, orario, ospiti, durata, lingua e dettagli pickup.', copyright: '© 2026 Progetto Tours. Tutti i diritti riservati.',
    fullRome: 'Esperienza completa di Roma', fullRomeTitle: 'Una prenotazione, un tour completo dei grandi classici di Roma', fullRomeText: 'Questo tour è presentato come un unico viaggio attraverso Roma, con monumenti e piazze principali mostrati come punti salienti del percorso e non come prodotti separati da prenotare.',
    essentialCard: 'Il Tour Essential è pensato come introduzione panoramica di un’ora, ideale per gli ospiti che desiderano una panoramica più breve ma elegante dell’atmosfera e dei monumenti di Roma.',
    experienceCard: 'Il Tour Experience è pensato per due ore o più, offrendo più tempo per racconti, foto, atmosfera e una sensazione più completa di Roma durante il percorso.',
    reservationCard: 'Il modulo di prenotazione permette ora di scegliere subito il tipo di tour e la lingua preferita del tour, così sia il Tour Essential sia il Tour Experience possono essere prenotati con maggiore chiarezza.',
    placesIncluded: 'Luoghi inclusi', placesTitle: 'Monumenti, piazze e atmosfera di Roma in un solo itinerario', placesText: 'L’itinerario può includere l’area del Vaticano, il Colosseo, il Pantheon, Piazza Navona, Piazza Venezia, la Fontana di Trevi e Piazza di Spagna, presentati come un’unica esperienza romana ricca e memorabile.',
    easyBooking: 'Prenotazione facile', easyBookingText: 'Il sito resta disponibile in inglese, italiano, francese, tedesco e spagnolo, e durante la prenotazione l’ospite può anche scegliere la lingua preferita del tour.',
    tourHighlights: 'Punti salienti del tour', completeRoute: 'Il percorso completo di Roma', completeRouteText: 'Questa pagina spiega i principali monumenti e le piazze comprese nel tour generale di Roma, aiutando l’ospite a capire il carattere dell’esperienza prima della prenotazione.',
    reserveFull: 'Prenota il tour completo di Roma', reserveComplete: 'Prenota il tour completo',
    reservation: 'Prenotazione', reservationPerson: 'Nome della prenotazione', email: 'Email', date: 'Data', time: 'Orario', guests: 'Ospiti', language: 'Lingua del tour', pickup: 'Pickup o punto d’incontro', duration: 'Durata', continue: 'Continua', back: 'Indietro', continuePayment: 'Continua al pagamento', totalEstimate: 'Totale stimato',
    stepEssential: '1. Essenziali', stepExperience: '2. Esperienza', bookingReceived: 'Prenotazione ricevuta', paymentFailed: 'Pagamento non completato', successText: 'La versione di produzione dovrebbe inviare un’email di conferma al cliente e una notifica all’amministrazione dopo il pagamento riuscito.', failureText: 'Il flusso dovrebbe permettere al visitatore di riprovare il pagamento con il minimo attrito possibile.'
  },
  fr: {
    brand: 'Progetto Tours', nav: ['Tours', 'Réserver', 'À propos', 'FAQ', 'Contact'], heroBadge: 'La joie de Rome en golf cart privé', heroTitle: 'Découvrez Rome avec beauté, confort et votre propre rythme.', heroText: 'Du Vatican et du Colisée au Panthéon, Piazza Navona, Piazza Venezia, Fontaine de Trevi et Escaliers Espagnols, le site aide le visiteur à ressentir Rome avant même la réservation.', langText: 'Site disponible en anglais, italien, français, allemand et espagnol. Les clients peuvent aussi choisir la langue parlée préférée pour la visite.', reserve: 'Réserver', discover: 'Découvrir le parcours', bookingTitle: 'Réservation rapide, sensation premium', bookingText: 'La réservation doit être simple et professionnelle : nom, email, date, heure, invités, durée, langue et détails de prise en charge.', copyright: '© 2026 Progetto Tours. Tous droits réservés.',
    fullRome: 'Expérience complète de Rome', fullRomeTitle: 'Une réservation pour un tour complet des grands incontournables de Rome', fullRomeText: 'Cette visite est présentée comme un seul voyage à travers Rome, où les monuments et les places majeurs sont montrés comme les temps forts du parcours et non comme des produits séparés à réserver.',
    essentialCard: 'Le Tour Essentiel est conçu comme une introduction panoramique d’une heure, idéale pour les visiteurs qui souhaitent un aperçu plus court mais élégant de l’atmosphère et des monuments de Rome.',
    experienceCard: 'Le Tour Expérience est conçu pour deux heures ou plus, avec davantage de temps pour les récits, les photos, l’ambiance et une sensation plus complète de Rome pendant le parcours.',
    reservationCard: 'Le formulaire de réservation permet désormais de choisir dès le début le type de tour et la langue préférée pour la visite, afin que le Tour Essentiel et le Tour Expérience puissent être réservés plus clairement.',
    placesIncluded: 'Lieux inclus', placesTitle: 'Monuments, places et atmosphère de Rome en un seul itinéraire', placesText: 'L’itinéraire peut inclure la zone du Vatican, le Colisée, le Panthéon, Piazza Navona, Piazza Venezia, la Fontaine de Trevi et les Escaliers Espagnols, présentés comme une seule expérience romaine riche et mémorable.',
    easyBooking: 'Réservation facile', easyBookingText: 'Le site reste disponible en anglais, italien, français, allemand et espagnol, et le visiteur peut aussi choisir la langue préférée de la visite pendant la réservation.',
    tourHighlights: 'Temps forts du tour', completeRoute: 'L’itinéraire complet de Rome', completeRouteText: 'Cette page explique les principaux monuments et places inclus dans le tour général de Rome, afin d’aider le visiteur à comprendre le caractère de l’expérience avant la réservation.',
    reserveFull: 'Réserver le tour complet de Rome', reserveComplete: 'Réserver la visite complète',
    reservation: 'Réservation', reservationPerson: 'Nom de la réservation', email: 'Email', date: 'Date', time: 'Heure', guests: 'Participants', language: 'Langue du tour', pickup: 'Prise en charge ou point de rendez-vous', duration: 'Durée', continue: 'Continuer', back: 'Retour', continuePayment: 'Continuer vers le paiement', totalEstimate: 'Total estimé',
    stepEssential: '1. Essentiel', stepExperience: '2. Expérience', bookingReceived: 'Réservation reçue', paymentFailed: 'Paiement non finalisé', successText: 'La version de production devrait envoyer un email de confirmation au client et une notification à l’administration après le paiement réussi.', failureText: 'Le parcours devrait permettre au visiteur de réessayer le paiement avec un minimum de friction.'
  },
  de: {
    brand: 'Progetto Tours', nav: ['Touren', 'Reservieren', 'Über uns', 'FAQ', 'Kontakt'], heroBadge: 'Die Freude Roms im privaten Golfcart', heroTitle: 'Erleben Sie Rom mit Schönheit, Komfort und eigenem Rhythmus.', heroText: 'Vom Vatikan und Kolosseum bis zum Pantheon, Piazza Navona, Piazza Venezia, Trevi-Brunnen und Spanischer Treppe hilft die Website Besuchern, Rom schon vor der Buchung zu spüren.', langText: 'Website verfügbar auf Englisch, Italienisch, Französisch, Deutsch und Spanisch. Gäste können auch die bevorzugte Sprache für die Tour wählen.', reserve: 'Jetzt reservieren', discover: 'Route entdecken', bookingTitle: 'Schnelle Reservierung, hochwertiges Gefühl', bookingText: 'Die Reservierung soll einfach und professionell sein: Name, E-Mail, Datum, Uhrzeit, Gäste, Dauer, Sprache und Abholdetails.', copyright: '© 2026 Progetto Tours. Alle Rechte vorbehalten.',
    fullRome: 'Das vollständige Rom-Erlebnis', fullRomeTitle: 'Eine Reservierung für eine vollständige Rom-Highlights-Tour', fullRomeText: 'Diese Tour wird als eine einzige Reise durch Rom präsentiert, bei der die wichtigsten Monumente und Plätze als Höhepunkte der Route gezeigt werden und nicht als getrennte Produkte zur Buchung.',
    essentialCard: 'Die Essential Tour ist als einstündige Panorama-Einführung gedacht und ideal für Gäste, die einen kürzeren, aber stilvollen Überblick über die Atmosphäre und Sehenswürdigkeiten Roms wünschen.',
    experienceCard: 'Die Experience Tour ist für zwei Stunden oder mehr gedacht und bietet mehr Zeit für Geschichten, Fotos, Atmosphäre und ein vollständigeres Rom-Gefühl während der Route.',
    reservationCard: 'Im Buchungsformular kann der Gast nun direkt den Tourtyp und die bevorzugte Toursprache wählen, sodass sowohl die Essential Tour als auch die Experience Tour klarer reserviert werden können.',
    placesIncluded: 'Enthaltene Orte', placesTitle: 'Monumente, Plätze und römische Atmosphäre auf einer Route', placesText: 'Die Route kann den Vatikanbereich, das Kolosseum, das Pantheon, Piazza Navona, Piazza Venezia, den Trevi-Brunnen und die Spanische Treppe umfassen, präsentiert als ein einziges reiches und unvergessliches Rom-Erlebnis.',
    easyBooking: 'Einfache Buchung', easyBookingText: 'Die Website bleibt auf Englisch, Italienisch, Französisch, Deutsch und Spanisch verfügbar, und der Gast kann während der Reservierung auch die bevorzugte Sprache für die Tour auswählen.',
    tourHighlights: 'Tour-Highlights', completeRoute: 'Die vollständige Rom-Route', completeRouteText: 'Diese Seite erklärt die wichtigsten Monumente und Plätze der gesamten Rom-Tour und hilft dem Gast, den Charakter des Erlebnisses vor der Buchung zu verstehen.',
    reserveFull: 'Die vollständige Rom-Tour reservieren', reserveComplete: 'Die komplette Tour reservieren',
    reservation: 'Reservierung', reservationPerson: 'Name der Reservierung', email: 'E-Mail', date: 'Datum', time: 'Uhrzeit', guests: 'Gäste', language: 'Toursprache', pickup: 'Abholung oder Treffpunkt', duration: 'Dauer', continue: 'Weiter', back: 'Zurück', continuePayment: 'Weiter zur Zahlung', totalEstimate: 'Geschätzter Gesamtpreis',
    stepEssential: '1. Wesentliches', stepExperience: '2. Erlebnis', bookingReceived: 'Reservierung erhalten', paymentFailed: 'Zahlung nicht abgeschlossen', successText: 'Die Produktionsversion sollte nach erfolgreicher Zahlung eine Bestätigungs-E-Mail an den Kunden und eine Benachrichtigung an die Verwaltung senden.', failureText: 'Der Ablauf sollte dem Besucher erlauben, die Zahlung mit möglichst wenig Reibung erneut zu versuchen.'
  },
  es: {
    brand: 'Progetto Tours', nav: ['Tours', 'Reservar', 'Nosotros', 'FAQ', 'Contacto'], heroBadge: 'La alegría de Roma en golf cart privado', heroTitle: 'Descubre Roma con belleza, comodidad y tu propio ritmo.', heroText: 'Desde la zona del Vaticano y el Coliseo hasta el Panteón, Piazza Navona, Piazza Venezia, la Fontana di Trevi y la Plaza de España, el sitio está pensado para que el visitante imagine Roma antes de reservar.', langText: 'Sitio disponible en inglés, italiano, francés, alemán y español. Los clientes también pueden elegir el idioma preferido para hablar durante el tour.', reserve: 'Reservar', discover: 'Descubrir la ruta', bookingTitle: 'Reserva rápida, sensación premium', bookingText: 'La reserva debe sentirse simple y profesional: solo nombre, email, fecha, hora, invitados, duración, idioma y detalles de recogida.', copyright: '© 2026 Progetto Tours. Todos los derechos reservados.',
    fullRome: 'Experiencia completa de Roma', fullRomeTitle: 'Una reserva para un recorrido completo por los grandes clásicos de Roma', fullRomeText: 'Este tour se presenta como un solo viaje por Roma, donde los principales monumentos y plazas aparecen como puntos fuertes del recorrido y no como productos separados para reservar.',
    essentialCard: 'El Tour Esencial está pensado como una introducción panorámica de una hora, ideal para visitantes que desean una visión más breve pero elegante del ambiente y los monumentos de Roma.',
    experienceCard: 'El Tour Experiencia está pensado para dos horas o más, con más tiempo para historias, fotos, ambiente y una sensación más completa de Roma durante el recorrido.',
    reservationCard: 'El formulario de reserva permite ahora elegir desde el inicio el tipo de tour y el idioma preferido para la visita, para que tanto el Tour Esencial como el Tour Experiencia puedan reservarse con más claridad.',
    placesIncluded: 'Lugares incluidos', placesTitle: 'Monumentos, plazas y ambiente de Roma en una sola ruta', placesText: 'La ruta puede incluir la zona del Vaticano, el Coliseo, el Panteón, Piazza Navona, Piazza Venezia, la Fontana di Trevi y la Plaza de España, presentados como una sola experiencia romana rica y memorable.',
    easyBooking: 'Reserva fácil', easyBookingText: 'El sitio sigue disponible en inglés, italiano, francés, alemán y español, y durante la reserva el visitante también puede elegir el idioma preferido para el tour.',
    tourHighlights: 'Puntos destacados del tour', completeRoute: 'La ruta completa de Roma', completeRouteText: 'Esta página explica los principales monumentos y plazas incluidos en el tour general de Roma, ayudando al visitante a entender el carácter de la experiencia antes de reservar.',
    reserveFull: 'Reservar el tour completo de Roma', reserveComplete: 'Reservar el tour completo',
    reservation: 'Reserva', reservationPerson: 'Nombre de la reserva', email: 'Email', date: 'Fecha', time: 'Hora', guests: 'Invitados', language: 'Idioma del tour', pickup: 'Recogida o punto de encuentro', duration: 'Duración', continue: 'Continuar', back: 'Volver', continuePayment: 'Continuar al pago', totalEstimate: 'Total estimado',
    stepEssential: '1. Esencial', stepExperience: '2. Experiencia', bookingReceived: 'Reserva recibida', paymentFailed: 'Pago no completado', successText: 'La versión de producción debería enviar un correo de confirmación al cliente y una notificación a la administración después del pago exitoso.', failureText: 'El flujo debería permitir al visitante reintentar el pago con la mínima fricción posible.'
  }
} as const;

export const landmarkCards = {
  en: [
    { title: 'Vatican City', text: 'An elegant part of the route where guests can feel the monumental and spiritual side of Rome.', image: photo.vatican },
    { title: 'Colosseum', text: 'One of the strongest visual symbols of Rome and a central moment of the panoramic tour.', image: photo.colosseum },
    { title: 'Pantheon', text: 'A timeless architectural landmark surrounded by historic streets and a uniquely Roman atmosphere.', image: photo.pantheon },
    { title: 'Piazza Navona', text: 'A lively and refined square known for fountains, beauty, and the charm of the historic center.', image: photo.navona },
    { title: 'Piazza Venezia', text: 'A monumental crossroads that connects different eras of Rome in one powerful setting.', image: photo.venezia },
    { title: 'Trevi Fountain', text: 'A joyful and iconic stop that adds emotion, ritual, and unforgettable imagery to the route.', image: photo.fountain },
    { title: 'Spanish Steps', text: 'A classic Roman stop that adds elegance, city life, and one of the most recognizable scenes in Rome.', image: photo.spanish }
  ],
  it: [
    { title: 'Città del Vaticano', text: 'Una parte elegante del percorso dove gli ospiti possono percepire il lato monumentale e spirituale di Roma.', image: photo.vatican },
    { title: 'Colosseo', text: 'Uno dei simboli visivi più forti di Roma e uno dei momenti centrali del tour panoramico.', image: photo.colosseum },
    { title: 'Pantheon', text: 'Un monumento senza tempo, circondato da strade storiche e da un’atmosfera autenticamente romana.', image: photo.pantheon },
    { title: 'Piazza Navona', text: 'Una piazza vivace ed elegante, famosa per le fontane, la bellezza e il fascino del centro storico.', image: photo.navona },
    { title: 'Piazza Venezia', text: 'Un nodo monumentale che unisce epoche diverse di Roma in uno scenario di grande impatto.', image: photo.venezia },
    { title: 'Fontana di Trevi', text: 'Una tappa iconica e piena di emozione che aggiunge rituale, immagini memorabili e magia al percorso.', image: photo.fountain },
    { title: 'Piazza di Spagna', text: 'Una classica tappa romana che aggiunge eleganza, vita cittadina e una delle scene più riconoscibili di Roma.', image: photo.spanish }
  ],
  fr: [
    { title: 'Cité du Vatican', text: 'Une partie élégante du parcours où les visiteurs peuvent ressentir le côté monumental et spirituel de Rome.', image: photo.vatican },
    { title: 'Colisée', text: 'L’un des symboles visuels les plus forts de Rome et l’un des moments centraux de la visite panoramique.', image: photo.colosseum },
    { title: 'Panthéon', text: 'Un monument intemporel entouré de rues historiques et d’une atmosphère profondément romaine.', image: photo.pantheon },
    { title: 'Piazza Navona', text: 'Une place vivante et raffinée, célèbre pour ses fontaines, sa beauté et le charme du centre historique.', image: photo.navona },
    { title: 'Piazza Venezia', text: 'Un carrefour monumental qui relie différentes époques de Rome dans un décor très marquant.', image: photo.venezia },
    { title: 'Fontaine de Trevi', text: 'Une étape emblématique et joyeuse qui ajoute émotion, rituel et images inoubliables au parcours.', image: photo.fountain },
    { title: 'Escaliers Espagnols', text: 'Une étape romaine classique qui ajoute élégance, vie urbaine et l’une des scènes les plus reconnaissables de Rome.', image: photo.spanish }
  ],
  de: [
    { title: 'Vatikanstadt', text: 'Ein eleganter Teil der Route, an dem Gäste die monumentale und spirituelle Seite Roms erleben können.', image: photo.vatican },
    { title: 'Kolosseum', text: 'Eines der stärksten visuellen Symbole Roms und ein zentraler Moment der Panorama-Tour.', image: photo.colosseum },
    { title: 'Pantheon', text: 'Ein zeitloses Bauwerk, umgeben von historischen Straßen und einer unverwechselbar römischen Atmosphäre.', image: photo.pantheon },
    { title: 'Piazza Navona', text: 'Ein lebendiger und eleganter Platz, bekannt für Brunnen, Schönheit und den Charme der Altstadt.', image: photo.navona },
    { title: 'Piazza Venezia', text: 'Ein monumentaler Knotenpunkt, der verschiedene Epochen Roms in einer eindrucksvollen Kulisse verbindet.', image: photo.venezia },
    { title: 'Trevi-Brunnen', text: 'Ein ikonischer und freudiger Stopp, der der Route Emotion, Ritual und unvergessliche Bilder verleiht.', image: photo.fountain },
    { title: 'Spanische Treppe', text: 'Ein klassischer römischer Halt, der Eleganz, Stadtleben und eine der bekanntesten Szenen Roms vermittelt.', image: photo.spanish }
  ],
  es: [
    { title: 'Ciudad del Vaticano', text: 'Una parte elegante del recorrido donde los visitantes pueden sentir el lado monumental y espiritual de Roma.', image: photo.vatican },
    { title: 'Coliseo', text: 'Uno de los símbolos visuales más fuertes de Roma y uno de los momentos centrales del tour panorámico.', image: photo.colosseum },
    { title: 'Panteón', text: 'Un monumento atemporal rodeado de calles históricas y de una atmósfera profundamente romana.', image: photo.pantheon },
    { title: 'Piazza Navona', text: 'Una plaza viva y refinada, famosa por sus fuentes, su belleza y el encanto del casco histórico.', image: photo.navona },
    { title: 'Piazza Venezia', text: 'Un cruce monumental que conecta distintas épocas de Roma en un escenario de gran impacto.', image: photo.venezia },
    { title: 'Fontana di Trevi', text: 'Una parada icónica y alegre que añade emoción, ritual e imágenes inolvidables al recorrido.', image: photo.fountain },
    { title: 'Plaza de España', text: 'Una parada clásica de Roma que añade elegancia, vida urbana y una de las escenas más reconocibles de la ciudad.', image: photo.spanish }
  ]
} as const;

export function dict(locale: string) {
  return copy[(locale as Locale) || 'en'] ?? copy.en;
}

export function getLandmarks(locale: string) {
  return landmarkCards[(locale as Locale) || 'en'] ?? landmarkCards.en;
}

export function getTourTypes(locale: string) {
  return tourTypes[(locale as Locale) || 'en'] ?? tourTypes.en;
}
