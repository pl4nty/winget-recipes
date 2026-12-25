export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Luttik',
		repo: 'fast-action',
	},
	urls: [
		'https://github.com/Luttik/fast-action/releases/download/{github.rawTag}/FastActionSetup-{version}-x64.exe',
	],
});
