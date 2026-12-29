export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://windows-sales.bitfabric.co/SalesModule.Client.Windows-win-Setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
