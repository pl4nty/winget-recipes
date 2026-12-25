export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darusc',
		repo: 'Mousedroid',
	},
	urls: [
		'https://github.com/darusc/Mousedroid/releases/download/{github.rawTag}/mousedroid_win64.zip',
	],
});
