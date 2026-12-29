export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jnury',
		repo: 'NodLight',
	},
	urls: [
		'https://github.com/jnury/NodLight/releases/download/v{version}/NodLight-{version}-win-x64.msi',
	],
});
