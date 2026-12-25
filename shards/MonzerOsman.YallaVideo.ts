export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'monzer15',
		repo: 'yalla-video-releases',
	},
	urls: [
		'https://github.com/monzer15/yalla-video-releases/releases/download/v{version}/Yalla-Video-Setup-{version}.exe',
	],
});
