export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ai-shifu',
		repo: 'ChatALL',
	},
	urls: [
		'https://github.com/ai-shifu/ChatALL/releases/download/v{version}/ChatALL-{version}-win-x64.exe',
		'https://github.com/ai-shifu/ChatALL/releases/download/v{version}/ChatALL-{version}-win-arm64.exe',
	],
});
