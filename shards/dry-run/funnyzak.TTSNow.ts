export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'funnyzak',
		repo: 'tts-now',
	},
	urls: [
		'https://github.com/funnyzak/tts-now/releases/download/{version}/TTS.Now.Setup.{version}.exe',
	],
});
