export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saturneric',
		repo: 'GpgFrontend',
	},
	urls: [
		'https://github.com/saturneric/GpgFrontend/releases/download/v{version}/GpgFrontend-{version}-windows-x86_64.msix',
	],
});
