export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://apps.kdl-tech.fr/kdl-privacy-browser/',
		regex: /KDL-Privacy-Browser-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://kdl-tech.fr/telechargements/KDL-Privacy-Browser-Setup-{version}.exe'],
});
