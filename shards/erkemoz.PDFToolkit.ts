export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erkemoz-wq',
		repo: 'erkemoz-pdf-toolkit',
	},
	urls: [
		'https://github.com/erkemoz-wq/erkemoz-pdf-toolkit/releases/download/v{version}/ErkemozPDFToolkit_Kurulum_{version}.exe',
	],
});
