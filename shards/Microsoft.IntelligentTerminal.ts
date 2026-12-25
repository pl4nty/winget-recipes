export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'intelligent-terminal',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/microsoft/intelligent-terminal/releases/download/{github.rawTag}/Microsoft.IntelligentTerminal_{version}.0_8wekyb3d8bbwe.msixbundle',
	],
});
