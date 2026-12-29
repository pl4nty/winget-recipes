export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://cp.intermedia.net/voice/pbx/softphonereleases/default/latest-win/intermedia-unite.exe',
	],
});
