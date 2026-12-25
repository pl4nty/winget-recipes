export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LinwoodDev',
		repo: 'Flow',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/LinwoodDev/Flow/releases/download/v{version}/linwood-flow-windows-setup-x86_64.exe',
		'https://github.com/LinwoodDev/Flow/releases/download/v{version}/linwood-flow-windows-setup-arm64.exe',
	],
});
