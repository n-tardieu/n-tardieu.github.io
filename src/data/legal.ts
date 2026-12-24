// Identité de l'éditeur, pour les mentions légales. Un éditeur professionnel (apps payantes ou
// avec achats) doit publier son adresse et son téléphone, et son SIREN s'il est immatriculé.
// Une ligne à null n'est pas affichée : la page n'est complète qu'une fois tout rempli.
export const PUBLISHER: {
	name: string;
	status: string | null;
	address: string | null;
	phone: string | null;
	siren: string | null;
	vat: string | null;
} = {
	name: 'Nicolas Tardieu',
	/** Ex. « Entrepreneur individuel (EI) ». */
	status: null,
	address: null,
	phone: null,
	siren: null,
	/** Numéro de TVA, ou « TVA non applicable, article 293 B du CGI ». */
	vat: null,
};
