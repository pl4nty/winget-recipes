export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.easy2convert.com/dlnmabb/png2dds.exe'],
	state: { source: 'value', value: '{version}' },
});
