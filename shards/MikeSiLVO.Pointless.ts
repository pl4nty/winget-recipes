export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MikeSiLVO',
		repo: 'Pointless',
	},
	urls: [
		'https://github.com/MikeSiLVO/Pointless/releases/download/v{version}/Pointless.exe',
	],
});
