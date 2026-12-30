export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: [
		'https://www.srware.net/downloads/srware_iron64.exe',
		'https://www.srware.net/downloads/srware_iron.exe',
	],
});
