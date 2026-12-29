export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LegendNed',
		repo: 'Vido',
	},
	urls: [
		'https://github.com/LegendNed/Vido/releases/download/{version}/Vido-setup.exe',
	],
});
