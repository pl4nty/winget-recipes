export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://high-novation.com/fr/produit/superfec/essai/',
		regex: />v(\d{4}\.\d{2}\.\d{2}\.\d{4})</i,
	},
	urls: [
		'https://high-novation.com/media/products/releases/superfec/{version}/High-novation_SuperFEC-{version}.exe',
	],
});
