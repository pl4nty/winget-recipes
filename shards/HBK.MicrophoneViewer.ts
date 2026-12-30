export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{
			url: 'https://www.bksv.com/downloads/micviewer/Microphone%20Viewer%207.1.0.zip',
			nestedInstallerMatches: ['Microphone Viewer 7.1.0.exe'],
		},
	],
	state: { source: 'value', value: '{version}' },
});
