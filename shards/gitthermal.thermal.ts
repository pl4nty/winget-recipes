export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gitthermal',
		repo: 'thermal',
	},
	urls: [
		'https://github.com/gitthermal/thermal/releases/download/{github.rawTag}/thermal-win-{version}.exe',
	],
});
