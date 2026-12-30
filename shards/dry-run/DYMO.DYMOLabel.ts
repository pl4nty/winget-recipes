export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dymoreleasecontent.blob.core.windows.net/dymo-release/DLS8Setup8.7.4.exe'],
});
