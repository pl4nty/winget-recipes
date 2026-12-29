export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.nbc66.dev/Crowbar/setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
