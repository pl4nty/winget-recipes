export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiaozhu188',
		repo: 'electron-vue-cloud-music',
	},
	urls: [
		'https://github.com/xiaozhu188/electron-vue-cloud-music/releases/download/{github.rawTag}/test-Setup-{version}.exe',
	],
});
