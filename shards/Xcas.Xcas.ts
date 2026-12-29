export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www-fourier.univ-grenoble-alpes.fr/~parisse/install_en.html',
		regex: /href="giac\/xcaswininst\.exe">64 bits[^<]*<\/a> \((\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www-fourier.univ-grenoble-alpes.fr/~parisse/giac/xcaswininst.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
