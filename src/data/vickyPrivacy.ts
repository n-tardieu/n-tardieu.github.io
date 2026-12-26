// Politique de confidentialité de Vicky, dans les six langues de l'app.
// À garder en accord avec l'écran « Confidentialité » de l'app (privacy.body dans vicky/i18n/locales).
// Les liens sont remplacés à l'affichage : {mail}, {rc} (politique de RevenueCat), {cnil}.
export interface PrivacyText {
	lang: string;
	label: string;
	title: string;
	updated: string;
	short: string;
	/** Un titre, puis des paragraphes ; une liste est un tableau. */
	parts: [string, ...(string | string[])[]][];
}

export const VICKY_PRIVACY: PrivacyText[] = [
	{
		lang: 'fr',
		label: 'Français',
		title: 'Confidentialité',
		updated: 'Dernière mise à jour : 26 décembre 2026',
		short:
			'En bref : pas de compte, pas de publicité, pas de mesure d’audience. Tes sorties et tes réglages restent sur ton téléphone. Un seul service extérieur, RevenueCat, sert à vérifier l’achat facultatif.',
		parts: [
			['Qui est responsable', 'Vicky est éditée par Nicolas Tardieu, développeur indépendant en France, responsable du traitement de tes données. Pour toute question : {mail}.'],
			[
				'Ce qui reste sur ton téléphone',
				['les jours où tu as aéré et la sortie en cours ;', 'la durée, l’heure du rappel, les pauses et la langue ;', 'les trouvailles, la décoration et le fait d’avoir acheté ou non la collection.'],
				'L’app n’a pas de serveur : nous ne recevons rien de tout cela. Si ton téléphone est sauvegardé par Apple ou Google, cette sauvegarde peut en contenir une copie.',
			],
			['Notifications', 'Les rappels et la fin de la sortie sont programmés sur ton téléphone, si tu l’acceptes. Rien n’est envoyé pour les afficher. Tu peux les couper dans l’app ou dans les réglages du téléphone.'],
			[
				'L’achat de la collection',
				'L’app est gratuite et l’achat est facultatif. Apple ou Google traite le paiement : nous ne voyons ni ta carte, ni ton nom.',
				'Pour savoir si la collection est achetée, l’app contacte le service RevenueCat à chaque ouverture, même sans achat. RevenueCat reçoit :',
				['un identifiant anonyme, créé au hasard pour l’app ;', 'l’historique de tes achats dans l’app : produit, date, prix et reçu du magasin ;', 'des informations techniques : modèle et système du téléphone, version de l’app, langue, pays et adresse IP.'],
				'Ces données servent à te fournir l’achat et à le restaurer, ce qui est nécessaire au service que tu demandes. Elles ne servent ni à la publicité, ni au pistage, et ne sont pas revendues. RevenueCat les traite aux États-Unis, avec les clauses types de la Commission européenne. Voir {rc}.',
			],
			['Ce que l’app ne demande pas', 'Ni ta position, ni tes contacts, ni tes photos, ni le micro, ni tes données de santé. La saison du jardin vient de la date et de la région réglées sur ton téléphone.'],
			[
				'Combien de temps, et comment effacer',
				'Sur ton téléphone, les données restent jusqu’à ce que tu supprimes l’app. L’historique d’achat reste chez RevenueCat tant qu’il sert à restaurer ton achat.',
				'Pour le faire effacer, écris à {mail} avec le numéro de commande de ton reçu Apple ou Google : comme l’identifiant est anonyme, c’est le moyen de te retrouver. Après l’effacement, la collection peut redevenir verrouillée jusqu’à ce que tu restaures ton achat.',
			],
			['Tes droits', 'Tu peux demander à accéder à tes données, à les corriger, à les récupérer, à les effacer, à en limiter l’usage ou t’y opposer. Écris à {mail} : nous répondons sous un mois. Si tu nous écris, ton message ne sert qu’à te répondre. Si la réponse ne te convient pas, tu peux saisir la {cnil}.'],
			['Si cette page change', 'Nous la mettrons à jour, avec sa date, avant de traiter tes données autrement.'],
		],
	},
	{
		lang: 'en',
		label: 'English',
		title: 'Privacy',
		updated: 'Last updated: December 26, 2026',
		short:
			'In short: no account, no ads, no analytics. Your outings and settings stay on your phone. A single outside service, RevenueCat, checks the optional purchase.',
		parts: [
			['Who is responsible', 'Vicky is published by Nicolas Tardieu, an independent developer based in France and the controller of your data. For any question: {mail}.'],
			[
				'What stays on your phone',
				['the days you aired your home and the current outing;', 'the duration, reminder time, pauses and language;', 'the finds, the decoration and whether you bought the collection.'],
				'The app has no server: we receive none of this. If your phone is backed up by Apple or Google, that backup may contain a copy.',
			],
			['Notifications', 'Reminders and the end of an outing are scheduled on your phone, if you allow it. Nothing is sent to display them. You can turn them off in the app or in your phone’s settings.'],
			[
				'Buying the collection',
				'The app is free and the purchase is optional. Apple or Google handles the payment: we see neither your card nor your name.',
				'To know whether the collection has been bought, the app contacts the RevenueCat service each time it opens, even without a purchase. RevenueCat receives:',
				['an anonymous identifier, created at random for the app;', 'your in-app purchase history: product, date, price and store receipt;', 'technical information: phone model and system, app version, language, country and IP address.'],
				'This data is used to deliver and restore your purchase, which is necessary for the service you ask for. It is never used for advertising or tracking, and never sold. RevenueCat processes it in the United States under the European Commission’s standard contractual clauses. See {rc}.',
			],
			['What the app doesn’t ask for', 'Not your location, contacts, photos, microphone or health data. The season in the garden comes from the date and region set on your phone.'],
			[
				'How long, and how to erase it',
				'On your phone, data stays until you delete the app. The purchase history stays with RevenueCat for as long as it is needed to restore your purchase.',
				'To have it erased, write to {mail} with the order number from your Apple or Google receipt: since the identifier is anonymous, that is how we can find you. Afterwards, the collection may be locked again until you restore your purchase.',
			],
			['Your rights', 'You can ask to access, correct, retrieve or erase your data, restrict its use or object to it. Write to {mail}: we reply within a month. If you write to us, your message is only used to answer you. If the answer doesn’t suit you, you can complain to your data protection authority, which in France is the {cnil}.'],
			['If this page changes', 'We will update it, with its date, before handling your data differently.'],
		],
	},
	{
		lang: 'de',
		label: 'Deutsch',
		title: 'Datenschutz',
		updated: 'Letzte Aktualisierung: 26. Dezember 2026',
		short:
			'Kurz gesagt: kein Konto, keine Werbung, keine Nutzungsanalyse. Deine Runden und Einstellungen bleiben auf deinem Handy. Ein einziger externer Dienst, RevenueCat, prüft den freiwilligen Kauf.',
		parts: [
			['Wer verantwortlich ist', 'Vicky wird von Nicolas Tardieu herausgegeben, einem unabhängigen Entwickler in Frankreich, der für deine Daten verantwortlich ist. Bei Fragen: {mail}.'],
			[
				'Was auf deinem Handy bleibt',
				['die Tage, an denen du gelüftet hast, und die laufende Runde;', 'Dauer, Uhrzeit der Erinnerung, Pausen und Sprache;', 'Fundstücke, Einrichtung und ob du die Sammlung gekauft hast.'],
				'Die App hat keinen Server: Wir erhalten nichts davon. Wenn Apple oder Google dein Handy sichert, kann diese Sicherung eine Kopie enthalten.',
			],
			['Mitteilungen', 'Erinnerungen und das Ende einer Runde werden auf deinem Handy geplant, wenn du es erlaubst. Dafür wird nichts gesendet. Du kannst sie in der App oder in den Einstellungen des Handys ausschalten.'],
			[
				'Der Kauf der Sammlung',
				'Die App ist kostenlos und der Kauf freiwillig. Apple oder Google wickelt die Zahlung ab: Wir sehen weder deine Karte noch deinen Namen.',
				'Um zu wissen, ob die Sammlung gekauft wurde, kontaktiert die App bei jedem Öffnen den Dienst RevenueCat, auch ohne Kauf. RevenueCat erhält:',
				['eine anonyme, zufällig für die App erzeugte Kennung;', 'deine Käufe in der App: Produkt, Datum, Preis und Beleg des Stores;', 'technische Angaben: Modell und System des Handys, App-Version, Sprache, Land und IP-Adresse.'],
				'Diese Daten dienen dazu, deinen Kauf bereitzustellen und wiederherzustellen, was für den gewünschten Dienst nötig ist. Sie werden weder für Werbung noch für Tracking genutzt und nicht verkauft. RevenueCat verarbeitet sie in den USA auf Grundlage der Standardvertragsklauseln der Europäischen Kommission. Siehe {rc}.',
			],
			['Was die App nicht verlangt', 'Weder Standort noch Kontakte, Fotos, Mikrofon oder Gesundheitsdaten. Die Jahreszeit im Garten ergibt sich aus Datum und Region deines Handys.'],
			[
				'Wie lange, und wie du löschst',
				'Auf deinem Handy bleiben die Daten, bis du die App löschst. Die Kaufhistorie bleibt bei RevenueCat, solange sie zum Wiederherstellen deines Kaufs gebraucht wird.',
				'Um sie löschen zu lassen, schreib an {mail} und gib die Bestellnummer aus deinem Beleg von Apple oder Google an: Da die Kennung anonym ist, können wir dich nur so finden. Danach kann die Sammlung wieder gesperrt sein, bis du deinen Kauf wiederherstellst.',
			],
			['Deine Rechte', 'Du kannst Auskunft, Berichtigung, Herausgabe, Löschung oder Einschränkung verlangen oder der Nutzung widersprechen. Schreib an {mail}: Wir antworten innerhalb eines Monats. Deine Nachricht nutzen wir nur, um dir zu antworten. Bist du mit der Antwort nicht zufrieden, kannst du dich bei deiner Datenschutzbehörde beschweren, in Frankreich bei der {cnil}.'],
			['Wenn sich diese Seite ändert', 'Wir aktualisieren sie samt Datum, bevor wir deine Daten anders verarbeiten.'],
		],
	},
	{
		lang: 'es',
		label: 'Español',
		title: 'Privacidad',
		updated: 'Última actualización: 26 de diciembre de 2026',
		short:
			'En resumen: sin cuenta, sin publicidad, sin análisis de uso. Tus salidas y ajustes se quedan en tu teléfono. Un único servicio externo, RevenueCat, comprueba la compra opcional.',
		parts: [
			['Quién es responsable', 'Vicky es una app de Nicolas Tardieu, desarrollador independiente en Francia y responsable del tratamiento de tus datos. Para cualquier pregunta: {mail}.'],
			[
				'Lo que se queda en tu teléfono',
				['los días en que has ventilado y la salida en curso;', 'la duración, la hora del recordatorio, las pausas y el idioma;', 'los hallazgos, la decoración y si has comprado o no la colección.'],
				'La app no tiene servidor: no recibimos nada de eso. Si Apple o Google hace una copia de seguridad de tu teléfono, esa copia puede contenerlo.',
			],
			['Notificaciones', 'Los recordatorios y el final de la salida se programan en tu teléfono, si lo permites. No se envía nada para mostrarlos. Puedes desactivarlos en la app o en los ajustes del teléfono.'],
			[
				'La compra de la colección',
				'La app es gratuita y la compra es opcional. Apple o Google gestiona el pago: no vemos ni tu tarjeta ni tu nombre.',
				'Para saber si se ha comprado la colección, la app contacta con el servicio RevenueCat cada vez que se abre, incluso sin compra. RevenueCat recibe:',
				['un identificador anónimo, creado al azar para la app;', 'tu historial de compras en la app: producto, fecha, precio y recibo de la tienda;', 'información técnica: modelo y sistema del teléfono, versión de la app, idioma, país y dirección IP.'],
				'Estos datos sirven para entregarte la compra y restaurarla, algo necesario para el servicio que pides. No se usan para publicidad ni seguimiento, y no se venden. RevenueCat los trata en Estados Unidos con las cláusulas contractuales tipo de la Comisión Europea. Consulta {rc}.',
			],
			['Lo que la app no pide', 'Ni tu ubicación, ni tus contactos, ni tus fotos, ni el micrófono, ni tus datos de salud. La estación del jardín depende de la fecha y la región de tu teléfono.'],
			[
				'Cuánto tiempo y cómo borrarlos',
				'En tu teléfono, los datos se quedan hasta que eliminas la app. El historial de compras permanece en RevenueCat mientras sirva para restaurar tu compra.',
				'Para borrarlo, escribe a {mail} con el número de pedido de tu recibo de Apple o Google: como el identificador es anónimo, es la forma de encontrarte. Después, la colección puede volver a bloquearse hasta que restaures tu compra.',
			],
			['Tus derechos', 'Puedes pedir acceso a tus datos, corregirlos, recuperarlos, borrarlos, limitar su uso u oponerte a él. Escribe a {mail}: respondemos en el plazo de un mes. Si nos escribes, tu mensaje solo sirve para responderte. Si la respuesta no te convence, puedes reclamar ante tu autoridad de protección de datos, que en Francia es la {cnil}.'],
			['Si esta página cambia', 'La actualizaremos, con su fecha, antes de tratar tus datos de otra manera.'],
		],
	},
	{
		lang: 'pt-BR',
		label: 'Português',
		title: 'Privacidade',
		updated: 'Última atualização: 26 de dezembro de 2026',
		short:
			'Em resumo: sem conta, sem anúncios, sem análise de uso. Seus passeios e preferências ficam no seu celular. Um único serviço externo, a RevenueCat, verifica a compra opcional.',
		parts: [
			['Quem é responsável', 'Vicky é um app de Nicolas Tardieu, desenvolvedor independente na França e responsável pelo tratamento dos seus dados. Em caso de dúvida: {mail}.'],
			[
				'O que fica no seu celular',
				['os dias em que você arejou a casa e o passeio em andamento;', 'a duração, o horário do lembrete, as pausas e o idioma;', 'os achados, a decoração e se você comprou ou não a coleção.'],
				'O app não tem servidor: não recebemos nada disso. Se a Apple ou o Google fizer backup do seu celular, esse backup pode conter uma cópia.',
			],
			['Notificações', 'Os lembretes e o fim do passeio são programados no seu celular, se você permitir. Nada é enviado para exibi-los. Você pode desativá-los no app ou nos ajustes do celular.'],
			[
				'A compra da coleção',
				'O app é gratuito e a compra é opcional. A Apple ou o Google processa o pagamento: não vemos seu cartão nem seu nome.',
				'Para saber se a coleção foi comprada, o app entra em contato com o serviço RevenueCat toda vez que é aberto, mesmo sem compra. A RevenueCat recebe:',
				['um identificador anônimo, criado aleatoriamente para o app;', 'seu histórico de compras no app: produto, data, preço e recibo da loja;', 'informações técnicas: modelo e sistema do celular, versão do app, idioma, país e endereço IP.'],
				'Esses dados servem para entregar e restaurar sua compra, o que é necessário para o serviço que você pede. Não são usados para publicidade nem rastreamento e não são vendidos. A RevenueCat os trata nos Estados Unidos, com as cláusulas contratuais padrão da Comissão Europeia. Veja {rc}.',
			],
			['O que o app não pede', 'Nem sua localização, nem contatos, fotos, microfone ou dados de saúde. A estação do jardim vem da data e da região definidas no seu celular.'],
			[
				'Por quanto tempo e como apagar',
				'No seu celular, os dados ficam até você excluir o app. O histórico de compras fica na RevenueCat enquanto for útil para restaurar sua compra.',
				'Para apagá-lo, escreva para {mail} com o número do pedido do seu recibo da Apple ou do Google: como o identificador é anônimo, é assim que podemos encontrar você. Depois disso, a coleção pode voltar a ficar bloqueada até você restaurar a compra.',
			],
			['Seus direitos', 'Você pode pedir acesso aos seus dados, corrigi-los, recuperá-los, apagá-los, limitar seu uso ou se opor a ele. Escreva para {mail}: respondemos em até um mês. Se você nos escrever, sua mensagem serve apenas para responder. Se a resposta não for satisfatória, você pode reclamar à autoridade de proteção de dados do seu país: a ANPD no Brasil, a {cnil} na França.'],
			['Se esta página mudar', 'Vamos atualizá-la, com a data, antes de tratar seus dados de outra forma.'],
		],
	},
	{
		lang: 'pl',
		label: 'Polski',
		title: 'Prywatność',
		updated: 'Ostatnia aktualizacja: 26 grudnia 2026',
		short:
			'W skrócie: bez konta, bez reklam, bez analityki. Twoje spacery i ustawienia zostają w telefonie. Jedna zewnętrzna usługa, RevenueCat, sprawdza opcjonalny zakup.',
		parts: [
			['Kto odpowiada za dane', 'Vicky wydaje Nicolas Tardieu, niezależny programista z Francji i administrator twoich danych. W razie pytań: {mail}.'],
			[
				'Co zostaje w telefonie',
				['dni, w których wietrzysz mieszkanie, i trwający spacer;', 'czas trwania, godzina przypomnienia, przerwy i język;', 'znaleziska, wystrój oraz informacja, czy kolekcja została kupiona.'],
				'Aplikacja nie ma serwera: nic z tego do nas nie trafia. Jeśli Apple lub Google tworzy kopię zapasową telefonu, może ona zawierać te dane.',
			],
			['Powiadomienia', 'Przypomnienia i koniec spaceru są planowane w telefonie, jeśli na to pozwolisz. Nic nie jest wysyłane, aby je wyświetlić. Możesz je wyłączyć w aplikacji lub w ustawieniach telefonu.'],
			[
				'Zakup kolekcji',
				'Aplikacja jest darmowa, a zakup opcjonalny. Płatność obsługuje Apple lub Google: nie widzimy ani twojej karty, ani nazwiska.',
				'Aby sprawdzić, czy kolekcja została kupiona, aplikacja łączy się z usługą RevenueCat przy każdym uruchomieniu, nawet bez zakupu. RevenueCat otrzymuje:',
				['anonimowy identyfikator, utworzony losowo dla aplikacji;', 'historię zakupów w aplikacji: produkt, datę, cenę i potwierdzenie ze sklepu;', 'informacje techniczne: model i system telefonu, wersję aplikacji, język, kraj i adres IP.'],
				'Dane te służą do udostępnienia i przywrócenia zakupu, co jest niezbędne do działania usługi, o którą prosisz. Nie służą do reklam ani śledzenia i nie są sprzedawane. RevenueCat przetwarza je w Stanach Zjednoczonych na podstawie standardowych klauzul umownych Komisji Europejskiej. Zobacz: {rc}.',
			],
			['O co aplikacja nie prosi', 'Ani o lokalizację, ani o kontakty, zdjęcia, mikrofon czy dane o zdrowiu. Pora roku w ogrodzie wynika z daty i regionu ustawionych w telefonie.'],
			[
				'Jak długo i jak usunąć dane',
				'W telefonie dane pozostają do czasu usunięcia aplikacji. Historia zakupów pozostaje w RevenueCat tak długo, jak jest potrzebna do przywrócenia zakupu.',
				'Aby ją usunąć, napisz na {mail} i podaj numer zamówienia z potwierdzenia Apple lub Google: identyfikator jest anonimowy, więc tylko tak możemy cię odnaleźć. Potem kolekcja może znów być zablokowana, dopóki nie przywrócisz zakupu.',
			],
			['Twoje prawa', 'Możesz poprosić o dostęp do danych, ich poprawienie, przekazanie, usunięcie lub ograniczenie użycia albo wnieść sprzeciw. Napisz na {mail}: odpowiadamy w ciągu miesiąca. Twoja wiadomość posłuży tylko do udzielenia odpowiedzi. Jeśli odpowiedź cię nie zadowoli, możesz złożyć skargę do organu ochrony danych: w Polsce jest to UODO, we Francji {cnil}.'],
			['Jeśli ta strona się zmieni', 'Zaktualizujemy ją wraz z datą, zanim zaczniemy inaczej przetwarzać twoje dane.'],
		],
	},
];
