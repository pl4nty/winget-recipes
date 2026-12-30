export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloads.ams-erp.com/public/update/ams.client/release/40588/x64.zip'],
	state: { source: 'value', value: '{version}' },
});
