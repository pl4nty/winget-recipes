export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jhlee100',
		repo: 'search-program-releases',
	},
	urls: [
		'https://github.com/jhlee100/search-program-releases/releases/download/v{version}/ShowMeTheFile-{version}-win-x64.msi',
	],
});
