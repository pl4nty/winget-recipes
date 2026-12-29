export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robotlog',
		repo: 'YourTune',
	},
	urls: [
		'https://github.com/robotlog/YourTune/releases/download/v{version}/YourTune-Setup-{version}.exe',
	],
});
