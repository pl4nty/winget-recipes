export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanford',
		repo: 'lsnet',
	},
	urls: [
		'https://github.com/sanford/lsnet/releases/download/{github.rawTag}/lsnet-windows-x64.zip',
	],
});
