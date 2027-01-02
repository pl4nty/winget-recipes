export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://publicwsldistros.blob.core.windows.net/wsldistrostorage/OracleLinux_9.1-230428.Appx',
	],
	state: { source: 'value', value: '{version}' },
});
