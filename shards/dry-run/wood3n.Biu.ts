export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wood3n',
		repo: 'biu',
	},
	urls: [
		'https://github.com/wood3n/biu/releases/download/v{version}/Biu-{version}-win-setup-x64.exe',
		'https://github.com/wood3n/biu/releases/download/v{version}/Biu-{version}-win-setup-arm64.exe',
	],
});
