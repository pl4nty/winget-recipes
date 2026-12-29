export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CloudyWing',
		repo: 'AiAccountManager',
	},
	urls: [
		'https://github.com/CloudyWing/AiAccountManager/releases/download/v{version}/ai-account-manager-win-Setup.exe',
	],
});
