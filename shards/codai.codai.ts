export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codai-ro',
		repo: 'codai-desktop',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/codai-ro/codai-desktop/releases/download/{github.rawTag}/codai_{version}_x64-setup.exe',
	],
});
