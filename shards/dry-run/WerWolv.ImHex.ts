export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WerWolv',
		repo: 'ImHex',
	},
	urls: [
		'https://github.com/WerWolv/ImHex/releases/download/v{version}/imhex-{version}-Windows-x86_64.msi',
		'https://github.com/WerWolv/ImHex/releases/download/v{version}/imhex-{version}-Windows-arm64.msi',
	],
});
