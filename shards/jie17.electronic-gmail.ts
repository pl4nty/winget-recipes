export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jie-lyu',
		repo: 'electronic-gmail',
	},
	urls: [
		'https://github.com/jie-lyu/electronic-gmail/releases/download/{github.rawTag}/electronic-gmail-setup-{version}.exe',
	],
});
