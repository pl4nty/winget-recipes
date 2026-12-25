export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hidaba',
		repo: 'HidaChat',
	},
	urls: [
		'https://github.com/hidaba/HidaChat/releases/download/{github.rawTag}/HidaChat-v{version}.zip',
	],
});
