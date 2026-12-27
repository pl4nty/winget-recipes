export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'netease-youdao',
		repo: 'LobsterAI',
	},
	urls: [
		'https://github.com/netease-youdao/LobsterAI/releases/download/{version}/LobsterAI--win-x64.exe',
	],
});
