export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://websigner.softplan.com.br/Downloads/2.11.1/setup-win-pt'],
});
