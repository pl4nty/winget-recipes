export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JS8Call-improved',
		repo: 'JS8Call-improved',
	},
	urls: [
		'https://github.com/JS8Call-improved/JS8Call-improved/releases/download/v{version}/JS8Call-{version}-installer.exe',
	],
});
