export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rearzty',
		repo: 'MorphTo',
	},
	urls: [
		'https://github.com/rearzty/MorphTo/releases/download/v{version}/MorphTo-{version}-setup.exe',
	],
});
