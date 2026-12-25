export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yetone',
		repo: 'cumora-releases',
	},
	urls: [
		'https://github.com/yetone/cumora-releases/releases/download/v{version}/Cumora-Setup-{version}.exe',
	],
});
