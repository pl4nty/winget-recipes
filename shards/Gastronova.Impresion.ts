export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mati-caliz',
		repo: 'gastronova-print-agent',
	},
	urls: [
		'https://github.com/mati-caliz/gastronova-print-agent/releases/download/{github.rawTag}/gastronova-impresion.exe',
	],
});
