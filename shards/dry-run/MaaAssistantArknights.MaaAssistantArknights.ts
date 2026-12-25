export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MaaAssistantArknights',
		repo: 'MaaAssistantArknights',
	},
	urls: [
		'https://github.com/MaaAssistantArknights/MaaAssistantArknights/releases/download/v{version}/MAA-v{version}-win-x64.zip',
		'https://github.com/MaaAssistantArknights/MaaAssistantArknights/releases/download/v{version}/MAA-v{version}-win-arm64.zip',
	],
});
