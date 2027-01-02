export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/9a891aaba96b407db2a1880624af5c1d/mcls2.zip',
	],
	state: { source: 'value', value: '{version}' },
});
