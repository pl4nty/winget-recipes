export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChatLab',
		repo: 'ChatLab',
	},
	urls: [
		'https://github.com/ChatLab/ChatLab/releases/download/v{version}/ChatLab-{version}-setup.exe',
	],
});
