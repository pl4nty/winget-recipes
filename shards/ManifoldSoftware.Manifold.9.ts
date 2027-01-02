export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://manifold.net/updates/downloads.shtml',
		regex: /manifold-(9(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://manifold.net/updates/manifold-{version}.msi',
		'https://manifold.net/updates/manifold-{version}.exe',
	],
});
