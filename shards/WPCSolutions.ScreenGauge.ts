export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'carreirodev',
		repo: 'screengauge',
	},
	urls: [
		'https://github.com/carreirodev/screengauge/releases/download/v{version}/ScreenGauge-{version}-setup.exe',
	],
});
