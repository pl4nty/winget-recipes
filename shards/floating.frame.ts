export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'floating',
		repo: 'frame',
	},
	urls: [
		'https://github.com/floating/frame/releases/download/{github.rawTag}/Frame-Setup-{version}.exe',
	],
});
