export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://mellowmill.studio/apps/mellowmillstudio-windows.zip'],
	state: { source: 'value', value: '{version}' },
});
