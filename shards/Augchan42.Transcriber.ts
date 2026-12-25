export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'augchan42',
		repo: 'transcriber',
	},
	urls: [
		'https://github.com/augchan42/transcriber/releases/download/{github.rawTag}/TranscriberPortable.zip',
	],
});
