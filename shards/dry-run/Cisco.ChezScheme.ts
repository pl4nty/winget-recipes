export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cisco',
		repo: 'ChezScheme',
	},
	urls: [
		'https://github.com/cisco/ChezScheme/releases/download/v{version}/ChezScheme{version}.exe',
	],
});
