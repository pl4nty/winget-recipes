export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://go.microsoft.com/fwlink/?LinkID=615135',
		'https://go.microsoft.com/fwlink/?LinkID=615136',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
});
