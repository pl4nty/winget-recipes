export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kvirc',
		repo: 'KVIrc',
	},
	urls: [
		'https://github.com/kvirc/KVIrc/releases/download/{github.rawTag}/KVIrc-{version}-Quasar-x86_64.exe',
	],
});
