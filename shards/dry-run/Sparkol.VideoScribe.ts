export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://s3.amazonaws.com/cloud-files.sparkol.com/downloads/vs/latest/VideoScribe64.msi'],
});
