export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://timi.global.ssl.fastly.net/TIMi_Full/TIMiSetup_Full.exe'],
});
