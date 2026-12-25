export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LumenStorm',
		repo: 'OrisonSpace',
	},
	urls: [
		'https://github.com/LumenStorm/OrisonSpace/releases/download/v{version}/Orison-Space-Setup-{version}.exe',
	],
});
