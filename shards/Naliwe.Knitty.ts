export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Naliwe',
		repo: 'Knitty',
	},
	urls: [
		'https://github.com/Naliwe/Knitty/releases/download/v{version}/knitty-{version}-windows-x64.zip',
	],
});
