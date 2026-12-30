export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'http://www.stackless.com/binaries/MSI/3.7.9/stackless-3.7.9-amd64.exe',
		'http://www.stackless.com/binaries/MSI/3.7.9/stackless-3.7.9.exe',
	],
	state: { source: 'value', value: '{version}' },
});
