export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clawsoftware',
		repo: 'clawPDF',
	},
	urls: [
		'https://github.com/clawsoftware/clawPDF/releases/download/{github.rawTag}/clawPDF_{version}_setup.msi',
	],
});
