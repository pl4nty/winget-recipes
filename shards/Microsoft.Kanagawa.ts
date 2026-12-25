export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'kanagawa',
	},
	urls: [
		'https://github.com/microsoft/kanagawa/releases/download/v{version}/kanagawa-{version}-windows-x86_64.zip',
	],
});
