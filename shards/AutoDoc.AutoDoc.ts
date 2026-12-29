export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuetDisplay',
		repo: 'AutoDoc',
	},
	urls: [
		'https://github.com/DuetDisplay/AutoDoc/releases/download/v{version}/autodoc-{version}-setup.exe',
	],
});
