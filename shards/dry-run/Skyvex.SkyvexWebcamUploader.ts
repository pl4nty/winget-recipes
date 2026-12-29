export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://skyvex.org/downloads/SkyvexWebcamUploader.zip',
			nestedInstallerMatches: ['SkyvexWebcam.exe'],
		},
	],
	replace: true,
});
