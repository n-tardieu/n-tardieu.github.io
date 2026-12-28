// Les apps publiées. Le hub, les boutons de téléchargement et les liens
// /<slug>/telecharger lisent tous ce fichier : une nouvelle app = une entrée ici.

export interface StoreLinks {
	/** URL App Store, ou null tant que l'app n'y est pas. */
	ios: string | null;
	/** Identifiant App Store (bannière Smart App Banner de Safari). */
	iosId: string | null;
	/** URL Google Play, ou null tant que l'app n'y est pas. */
	android: string | null;
}

export interface AppEntry {
	slug: string;
	name: string;
	/** Une ligne, pour le hub et les balises meta. */
	tagline: string;
	/** Domaine, pour le surtitre de la carte du hub. */
	category: string;
	/** Ce qui est gratuit aujourd'hui, en quelques mots. À tenir à jour quand un prix change. */
	price: string;
	icon: string;
	/** Deux captures sans texte incrusté, pour la carte du hub. */
	preview: [string, string];
	/** Couleur d'identité, pour la carte du hub. */
	accent: string;
	/** Fond de la carte du hub. */
	surface: string;
	ink: string;
	stores: StoreLinks;
	/** Pages légale et d'aide, ou null tant qu'elles n'existent pas. */
	privacy: string | null;
	support: string | null;
	/** Autres pages légales, listées dans le pied de page. */
	legal?: { href: string; label: string }[];
	/** Adresse d'assistance, qui reçoit aussi la liste d'attente. */
	contact: string;
	/** Menu propre à l'app, si elle n'a pas les pages habituelles (voir appPages). */
	pages?: { href: string; label: string }[];
	/** Retirée du portfolio (accueil, à propos, pieds de page) : ses pages restent en ligne, les stores y renvoient. */
	hidden?: boolean;
}

export type AppSlug = 'coheria' | 'eau-et-cafe' | 'plouf' | 'openwindowcat' | 'dinnerguests';

export const APPS: AppEntry[] = [
	{
		slug: 'coheria',
		name: 'Coheria',
		tagline: 'La cohérence cardiaque, cinq minutes à la fois. Une vague à suivre, des rappels qui savent se taire.',
		category: 'Cohérence cardiaque',
		price: 'Gratuit · achat facultatif',
		icon: '/apps/coheria/icon.png',
		preview: ['/apps/coheria/ecrans/01-home.webp', '/apps/coheria/ecrans/02-state.webp'],
		accent: '#5B4BF5',
		surface: '#FDEEE1',
		ink: '#15171C',
		stores: {
			ios: 'https://apps.apple.com/app/id6777145501',
			iosId: '6777145501',
			android: 'https://play.google.com/store/apps/details?id=com.nicolastardieu.coheria',
		},
		privacy: '/privacy',
		support: '/support',
		contact: 'coheria.contact@gmail.com',
	},
	{
		slug: 'eau-et-cafe',
		hidden: true,
		name: 'Eau, Art & Café',
		tagline: 'Ton eau et ton café en un geste, l’heure de ton dernier café, et une œuvre d’art par jour.',
		category: 'Eau et caféine',
		price: 'Gratuit · café à offrir',
		icon: '/apps/eau-et-cafe/icon.png',
		preview: ['/apps/eau-et-cafe/ecrans/01-home.webp', '/apps/eau-et-cafe/ecrans/04-coffee.webp'],
		accent: '#1B2FD6',
		surface: '#EDEBE4',
		ink: '#0E0E0E',
		// L'app reprend les fiches de Brimm (même identifiant com.brimm.app). À la sortie de la v2, renseigner :
		// ios 'https://apps.apple.com/app/id6784258874', iosId '6784258874',
		// android 'https://play.google.com/store/apps/details?id=com.brimm.app'.
		stores: { ios: null, iosId: null, android: null },
		privacy: '/eau-et-cafe/confidentialite',
		support: '/eau-et-cafe/assistance',
		contact: 'ntardieu.contact@gmail.com',
	},
	{
		slug: 'plouf',
		name: 'Plouf',
		tagline: 'Une grenouille boit avec toi. Atteins ton objectif, elle gagne des costumes.',
		category: 'Hydratation',
		price: 'Bientôt disponible',
		icon: '/apps/plouf/icon.png',
		preview: ['/apps/plouf/ecrans/01-home.webp', '/apps/plouf/ecrans/02-activite.webp'],
		accent: '#FFD54A',
		surface: '#E5DEFA',
		ink: '#1E1E1C',
		stores: { ios: null, iosId: null, android: null },
		privacy: '/plouf/confidentialite/',
		support: '/plouf/assistance/',
		legal: [
			{ href: '/plouf/supprimer-mon-compte/', label: 'Supprimer mon compte' },
			{ href: '/plouf/mentions-legales/', label: 'Mentions légales' },
		],
		contact: 'ntardieu.contact@gmail.com',
		pages: [
			{ href: '/plouf/#costumes', label: 'Costumes' },
			{ href: '/plouf/#mare', label: 'La mare' },
			{ href: '/plouf/#questions', label: 'Questions' },
			{ href: '/plouf/blog/', label: 'Blog' },
		],
	},
	{
		// L'adresse reprend l'identifiant de l'app (com.nicolastardieu.openwindowcat) : le nom Vicky peut encore changer.
		slug: 'openwindowcat',
		name: 'Vicky',
		tagline: 'Une chatte te réclame dix minutes de fenêtre ouverte par jour. Tu aères, elle sort, elle boude.',
		category: 'Aération',
		price: 'Bientôt disponible',
		icon: '/apps/openwindowcat/icon.png',
		preview: ['/apps/openwindowcat/apercu-1.webp', '/apps/openwindowcat/apercu-2.webp'],
		accent: '#A63D25',
		surface: '#F0ECE5',
		ink: '#2D2B35',
		// À la sortie : ios 'https://apps.apple.com/app/id…', iosId '…',
		// android 'https://play.google.com/store/apps/details?id=com.nicolastardieu.openwindowcat'.
		stores: { ios: null, iosId: null, android: null },
		privacy: '/openwindowcat/confidentialite/',
		support: '/openwindowcat/#questions',
		contact: 'ntardieu.contact@gmail.com',
		pages: [
			{ href: '/openwindowcat/#minuteur', label: 'Le minuteur' },
			{ href: '/openwindowcat/#decoration', label: 'Sa pièce' },
			{ href: '/openwindowcat/#questions', label: 'Questions' },
		],
	},
	{
		// Comme Vicky, l'adresse reprend l'identifiant de l'app (com.nicolastardieu.dinnerguests) : le nom Tablée est provisoire.
		slug: 'dinnerguests',
		name: 'Tablée',
		tagline: 'Les allergies, les régimes et les goûts de tes invités, et ce que tu leur as déjà servi.',
		category: 'Repas entre amis',
		price: 'Bientôt disponible',
		icon: '/apps/dinnerguests/icon.png',
		preview: ['/apps/dinnerguests/3-accueil.webp', '/apps/dinnerguests/2-repas.webp'],
		accent: '#0E5A43',
		surface: '#E2F0EA',
		ink: '#0B0F14',
		stores: { ios: null, iosId: null, android: null },
		// Page à créer avant la sortie, à partir de tablee/docs/confidentialite.md.
		privacy: null,
		support: '/dinnerguests/#questions',
		contact: 'ntardieu.contact@gmail.com',
		pages: [
			{ href: '/dinnerguests/#repas', label: 'Le repas' },
			{ href: '/dinnerguests/#questions', label: 'Questions' },
		],
	},
];

/** Les apps montrées dans le portfolio. */
export const VISIBLE_APPS = APPS.filter((a) => !a.hidden);

/** Les projets qui ne sont pas des apps de téléphone : listés sur /apps/, avec leur page à /<slug>/. */
export const SITES = [
	{
		slug: 'argonautes',
		name: 'Les Argonautes',
		tagline: 'Les meilleures équipes d’athlétisme, calculées à partir des performances de chacun.',
		category: 'Athlétisme',
		note: 'Site pour les clubs',
		icon: '/apps/argonautes/icon.svg',
	},
];

export function getApp(slug: string): AppEntry {
	const app = APPS.find((a) => a.slug === slug);
	if (!app) throw new Error(`App inconnue : ${slug}`);
	return app;
}

export const SITE_NAME = 'Nicolas Tardieu';

/** Les pages du mini-site de chaque app, dans l'ordre du menu. */
export function appPages(app: AppEntry): { href: string; label: string }[] {
	if (app.pages) return app.pages;
	return [
		{ href: `/${app.slug}/fonctionnalites/`, label: 'Fonctionnalités' },
		{ href: `/${app.slug}/tarifs/`, label: 'Tarifs' },
		{ href: `/${app.slug}/guides/`, label: 'Guides' },
		{ href: `/${app.slug}/a-propos/`, label: 'À propos' },
	];
}

/** Plateformes où l'app n'est pas encore publiée. */
export function missingStores(app: AppEntry): string[] {
	return [!app.stores.ios && 'iPhone', !app.stores.android && 'Android'].filter(Boolean) as string[];
}

/** Liste d'attente par e-mail : un message prérempli vers l'assistance de l'app. */
export function waitlistHref(app: AppEntry): string | null {
	const missing = missingStores(app);
	if (!missing.length) return null;
	const subject = `Liste d’attente ${app.name} (${missing.join(' et ')})`;
	const body = `Bonjour,\n\nPréviens-moi quand ${app.name} sort sur ${missing.join(' et ')}.\n\nMerci !`;
	return `mailto:${app.contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Page Ko-fi pour les dons ponctuels. Tant qu'elle vaut null, la carte « Offre-moi un café » est masquée. */
export const KOFI_URL: string | null = null;

/** Lien direct vers le formulaire d'avis de chaque store. */
export function reviewLinks(app: AppEntry): { label: string; url: string }[] {
	const links: { label: string; url: string }[] = [];
	if (app.stores.ios) links.push({ label: 'App Store', url: `${app.stores.ios}?action=write-review` });
	if (app.stores.android) links.push({ label: 'Google Play', url: `${app.stores.android}&showAllReviews=true` });
	return links;
}
