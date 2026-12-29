export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://icq-www.hb.bizmrg.com/win/x32/icqsetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
