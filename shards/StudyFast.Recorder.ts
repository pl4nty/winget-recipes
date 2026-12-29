export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://uploads.studyfast.ai/studyfast-downloads/recorder/StudyFast-Recorder-Setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
