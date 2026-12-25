export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blocknetdx',
		repo: 'blocknet',
	},
	urls: [
		'https://github.com/blocknetdx/blocknet/releases/download/{github.rawTag}/blocknet-{version}-win64-setup-unsigned.exe',
	],
});
