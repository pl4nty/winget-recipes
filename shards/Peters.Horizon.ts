export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'peters',
		repo: 'horizon',
	},
	urls: [
		'https://github.com/peters/horizon/releases/download/{github.rawTag}/horizon-windows-x64.exe',
	],
});
