export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['https://downloads.ringcentral.com/sp/RingCentral-Phone-24.3.0.msi'],
	state: { source: 'value', value: '{version}' },
});
