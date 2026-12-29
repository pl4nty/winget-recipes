export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ralphk-86',
		repo: 'PlayMode',
	},
	urls: [
		'https://github.com/ralphk-86/PlayMode/releases/download/v{version}/PlayMode-{version}-setup-x64.exe',
	],
});
