export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wudaming00',
		repo: 'vocalcode-docs',
	},
	urls: [
		'https://github.com/wudaming00/vocalcode-docs/releases/download/{github.rawTag}/VocalCodeSetup-{version}.exe',
	],
});
