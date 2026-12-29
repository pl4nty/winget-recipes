export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://plazmaburst2.com/pb2/Plazma%20Burst%202%20installer%20by%20Lin.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
