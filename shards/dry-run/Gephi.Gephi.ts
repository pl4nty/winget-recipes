export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gephi',
		repo: 'gephi',
	},
	urls: [
		'https://github.com/gephi/gephi/releases/download/v{version}/gephi-{version}-windows-x64.exe',
	],
});
