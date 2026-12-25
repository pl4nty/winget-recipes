export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'graphql',
		repo: 'graphql-playground',
	},
	urls: [
		'https://github.com/graphql/graphql-playground/releases/download/{github.rawTag}/graphql-playground-electron-setup-{version}.exe',
	],
});
