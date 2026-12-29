export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sigillum.pl/pliki',
		regex: /Sigman_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://sigillum.pl/binaries/content/assets/Pliki/Sigman/Windows/Sigman_{version}.exe'],
});
