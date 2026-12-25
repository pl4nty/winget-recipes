export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saxobroko',
		repo: 'Ginger-Chrome',
	},
	version: {
		source: 'product',
	},
	urls: [
		'https://github.com/saxobroko/Ginger-Chrome/releases/download/{github.rawTag}/gingerinstall.exe',
	],
});
