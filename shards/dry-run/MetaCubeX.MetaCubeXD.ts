export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MetaCubeX',
		repo: 'metacubexd',
	},
	urls: [
		'https://github.com/MetaCubeX/metacubexd/releases/download/v{version}/MetaCubeXD-{version}-win-x64.exe',
		'https://github.com/MetaCubeX/metacubexd/releases/download/v{version}/MetaCubeXD-{version}-win-arm64.exe',
	],
});
