export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://publicwsldistros.blob.core.windows.net/wsldistrostorage/Ubuntu2004-230608_x64.appx',
		'https://publicwsldistros.blob.core.windows.net/wsldistrostorage/Ubuntu2004-230608_ARM64.appx',
	],
	state: { source: 'value', value: '{version}' },
});
