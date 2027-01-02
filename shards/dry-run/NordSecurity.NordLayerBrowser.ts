export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloads.nordlayer.com/nordbrowser/latest/NordBrowserSetup.exe'],
});
