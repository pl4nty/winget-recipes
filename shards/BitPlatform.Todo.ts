export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://windows-todo.bitfabric.co/TodoSample.Client.Windows-win-Setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
