export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ntxmproducts',
		repo: 'kinoflux-editor',
	},
	urls: [
		'https://github.com/ntxmproducts/kinoflux-editor/releases/download/v{version}/KinoFlux-Editor-Setup-{version}-x64.exe',
	],
});
