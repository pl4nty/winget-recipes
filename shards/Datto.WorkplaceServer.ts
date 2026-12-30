export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://us.workplace.datto.com/update/DattoWorkplaceServerSetup_v8.4.2.34.exe'],
	state: { source: 'value', value: '{version}' },
});
