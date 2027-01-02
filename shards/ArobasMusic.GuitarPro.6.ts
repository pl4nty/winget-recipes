export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloads.guitar-pro.com/gp6/gp6-full-win-r11686.exe'],
	state: { source: 'value', value: '{version}' },
});
