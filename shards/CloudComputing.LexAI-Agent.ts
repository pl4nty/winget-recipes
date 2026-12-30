export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://lexai.aivozone.com/download/lexai-agent-windows-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://lexai.aivozone.com/setup',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
});
