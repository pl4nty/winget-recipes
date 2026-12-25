export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThinkInAIXYZ',
		repo: 'deepchat',
	},
	urls: [
		'https://github.com/ThinkInAIXYZ/deepchat/releases/download/v{version}/DeepChat-{version}-windows-x64.exe',
	],
});
