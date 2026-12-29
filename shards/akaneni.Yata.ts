export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'akaneni',
		repo: 'yata',
	},
	urls: [
		'https://github.com/akaneni/yata/releases/download/v{version}/Yata-Setup-{version}.exe',
	],
});
