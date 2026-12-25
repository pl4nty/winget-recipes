export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'btsouth',
		repo: 'ceiling',
	},
	urls: [
		'https://github.com/btsouth/ceiling/releases/download/v{version}/Ceiling-{version}-Setup.exe',
	],
});
