export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lando',
		repo: 'core',
	},
	urls: [
		'https://github.com/lando/core/releases/download/v{version}/lando-win-x64-v{version}.exe',
		'https://github.com/lando/core/releases/download/v{version}/lando-win-arm64-v{version}.exe',
	],
});
