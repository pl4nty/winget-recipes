export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://cdn-my.esko.com/downloads/EskoSoftwarePlatform/2025-Q3-July/Interactive%20applications%20for%20Windows/Cape%20Pack%2025.07_Build_Q3_en.exe',
	],
	state: { source: 'value', value: '{version}' },
});
