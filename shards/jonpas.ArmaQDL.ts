export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jonpas',
		repo: 'ArmaQDL',
	},
	urls: [
		'https://github.com/jonpas/ArmaQDL/releases/download/v{version}/armaqdl.exe',
	],
});
