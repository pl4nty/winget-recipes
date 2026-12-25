export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ExpressLRS',
		repo: 'ExpressLRS-Configurator',
	},
	urls: [
		'https://github.com/ExpressLRS/ExpressLRS-Configurator/releases/download/v{version}/ExpressLRS-Configurator-Setup-{version}.exe',
	],
});
