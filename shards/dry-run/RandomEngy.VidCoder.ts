export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RandomEngy',
		repo: 'VidCoder',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/RandomEngy/VidCoder/releases/download/{github.rawTag}/VidCoder-{version}.exe',
	],
});
