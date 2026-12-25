export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matt-17',
		repo: 'QNetwork',
	},
	urls: [
		'https://github.com/Matt-17/QNetwork/releases/download/v{version}/QNetwork-{version}-x64.msi',
	],
});
