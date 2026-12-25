export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevinboss',
		repo: 'watchex',
	},
	urls: [
		'https://github.com/kevinboss/watchex/releases/download/{github.rawTag}/watchex-v{version}-win-x64.zip',
	],
});
