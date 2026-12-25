export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roryok',
		repo: 'poe-auto-updater',
	},
	urls: [
		'https://github.com/roryok/poe-auto-updater/releases/download/v{version}/poe-writer.{version}.exe',
	],
});
