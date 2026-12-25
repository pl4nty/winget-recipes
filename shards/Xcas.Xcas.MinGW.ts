export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www-fourier.univ-grenoble-alpes.fr/~parisse/install_en.html',
		regex: /giac\/xcaswininst\.exe">[^<]*<\/a> \((\d+\.\d+\.\d+-\d+) /i,
	},
	urls: ['https://www-fourier.univ-grenoble-alpes.fr/~parisse/giac/xcaswininst.exe'],
});
