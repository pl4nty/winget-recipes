export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://sovranti-assets-prod.s3.us-east-2.amazonaws.com/Generic/Builds/Sovranti_1.6.1.exe',
	],
	state: { source: 'value', value: '{version}' },
});
