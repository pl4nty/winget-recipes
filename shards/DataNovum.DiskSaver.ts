export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'novumdata0-collab',
		repo: 'disksaver',
	},
	urls: [
		'https://github.com/novumdata0-collab/disksaver/releases/download/v{version}/DiskSaver.exe',
	],
});
