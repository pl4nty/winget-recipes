export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'instatushq',
		repo: 'out',
	},
	urls: [
		'https://github.com/instatushq/out/releases/download/{github.rawTag}/Instatus-Out-Setup-{version}.exe',
	],
});
