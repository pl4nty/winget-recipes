export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.sprut.de/electronic/pic/projekte/adsb/adsb_all.zip'],
	state: { source: 'value', value: '{version}' },
});
