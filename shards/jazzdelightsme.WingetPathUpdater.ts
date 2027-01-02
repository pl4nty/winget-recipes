export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://github.com/jazzdelightsme/PowershellStub/releases/download/v2.0.0/PowershellStub.exe',
	],
	state: { source: 'value', value: '{version}' },
});
