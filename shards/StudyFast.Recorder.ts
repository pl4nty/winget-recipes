export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://uploads.studyfast.ai/studyfast-downloads/recorder/StudyFast-Recorder-Setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
