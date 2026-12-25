export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sdllc',
		repo: 'Basic-Excel-R-Toolkit',
	},
	urls: [
		'https://github.com/sdllc/Basic-Excel-R-Toolkit/releases/download/{version}/BERT-Installer-{version}.exe',
	],
});
