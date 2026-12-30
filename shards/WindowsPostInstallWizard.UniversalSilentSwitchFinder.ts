export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://static1.squarespace.com/static/555a4c09e4b01adc78467a1c/t/5ac5401eaa4a99de7a8b9155/1522876447578/ussf.zip',
	],
	state: { source: 'value', value: '{version}' },
});
