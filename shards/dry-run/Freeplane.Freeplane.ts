export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/freeplane/rss?path=/freeplane%20stable',
		regex: /Freeplane-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/freeplane/files/freeplane%20stable/Freeplane-Setup-{version}.exe/download',
	],
});
