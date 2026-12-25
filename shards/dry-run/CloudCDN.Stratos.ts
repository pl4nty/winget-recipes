export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sebastienrousseau',
		repo: 'stratos',
	},
	urls: [
		'https://github.com/sebastienrousseau/stratos/releases/download/v{version}/stratos-win-x64.exe',
	],
});
