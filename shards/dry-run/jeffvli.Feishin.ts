export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jeffvli',
		repo: 'feishin',
	},
	urls: [
		'https://github.com/jeffvli/feishin/releases/download/v{version}/Feishin-{version}-win-x64.exe',
		'https://github.com/jeffvli/feishin/releases/download/v{version}/Feishin-{version}-win-arm64.exe',
	],
});
