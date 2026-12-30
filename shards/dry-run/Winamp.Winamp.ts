export default defineShard({
	strategy: 'static',
	version: { source: 'file' },
	urls: ['https://download.winamp.com/winamp/winamp_latest_full.exe'],
});
