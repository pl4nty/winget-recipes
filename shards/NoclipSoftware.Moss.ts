export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevinmkchin',
		repo: 'moss',
	},
	urls: [
		'https://github.com/kevinmkchin/moss/releases/download/v{version}/moss-{version}-win-x64.zip',
	],
});
