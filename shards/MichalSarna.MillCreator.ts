export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michalsarna',
		repo: 'MillCreator',
	},
	urls: [
		'https://github.com/michalsarna/MillCreator/releases/download/v{version}/millcreator-v{version}-windows-x86_64-setup.exe',
	],
});
