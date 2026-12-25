export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zuboland',
		repo: 'honjin',
	},
	urls: [
		'https://github.com/zuboland/honjin/releases/download/v{version}/HONJIN-Setup-{version}.exe',
	],
});
