export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://scanprint.in/api/site/downloads',
		path: 'releases.winX64.version',
	},
	urls: ['https://scanprint.in/download/file/win-x64/{version}'],
});
