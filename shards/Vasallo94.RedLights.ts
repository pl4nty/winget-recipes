export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vasallo94',
		repo: 'redlights',
	},
	urls: [
		'https://github.com/Vasallo94/redlights/releases/download/v{version}/redlights-windows-x64.zip',
	],
});
