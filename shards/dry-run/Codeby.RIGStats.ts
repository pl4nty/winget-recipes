export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dvalfrid',
		repo: 'rigstats',
	},
	urls: [
		'https://github.com/dvalfrid/rigstats/releases/download/v{version}/RIGStats_{version}_x64-setup.exe',
	],
});
