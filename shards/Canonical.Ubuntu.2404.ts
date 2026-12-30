export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://publicwsldistros.blob.core.windows.net/wsldistrostorage/Ubuntu2404-240425.AppxBundle',
	],
	state: { source: 'value', value: '{version}' },
});
