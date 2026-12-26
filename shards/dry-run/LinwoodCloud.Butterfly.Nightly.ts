export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LinwoodDev',
		repo: 'Butterfly',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/LinwoodDev/Butterfly/releases/download/v{version}/linwood-butterfly-windows-setup-x86_64.exe',
		'https://github.com/LinwoodDev/Butterfly/releases/download/v{version}/linwood-butterfly-windows-setup-arm64.exe',
	],
});
