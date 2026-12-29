export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'F2cepalm',
		repo: 'Desktop_Dimension',
	},
	urls: [
		'https://github.com/F2cepalm/Desktop_Dimension/releases/download/v{version}/InfiniteSpace-v{version}-win-x64.zip',
	],
});
