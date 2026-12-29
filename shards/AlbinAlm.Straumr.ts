export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'albinalm',
		repo: 'straumr',
	},
	urls: [
		'https://github.com/albinalm/straumr/releases/download/v{version}/straumr-{version}-win-x64-setup.exe',
	],
});
