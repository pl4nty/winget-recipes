export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://gdlp01.c-wss.com/gds/5/0100004725/03/MF4010_MFDrivers_W64_uk_EN.exe'],
	state: { source: 'value', value: '{version}' },
});
