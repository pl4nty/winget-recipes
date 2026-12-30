export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://cdn.sw.altova.com/v2027/multi-lingual/FlowForceServer2027.exe',
		'https://cdn.sw.altova.com/v2027/multi-lingual/FlowForceServer2027_x64.exe',
	],
	state: { source: 'value', value: '{version}' },
});
