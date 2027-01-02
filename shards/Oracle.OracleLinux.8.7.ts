export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://publicwsldistros.blob.core.windows.net/wsldistrostorage/OracleLinux_8.7-230428.Appx',
	],
	state: { source: 'value', value: '{version}' },
});
