export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://voicevibe.ai/download',
		regex: /(\d+(?:\.\d+)+)\/VoiceVibeSetup-\d+(?:\.\d+)+\.exe/i,
	},
	urls: ['https://downloads.voicevibe.ai/releases/{version}/VoiceVibeSetup-{version}.exe'],
});
