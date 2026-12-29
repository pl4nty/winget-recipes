export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://link.sonocent.com/AudioNotetaker/Windows/Download'],
		regex: /SonocentAudioNotetaker_Win_(\d+(?:\.\d+)+)/i,
	},
});
