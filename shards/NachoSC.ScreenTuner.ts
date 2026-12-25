export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NachoSC',
		repo: 'ScreenTuner',
	},
	urls: [
		'https://github.com/NachoSC/ScreenTuner/releases/download/v{version}/ScreenTuner-{version}-setup.exe',
	],
});
