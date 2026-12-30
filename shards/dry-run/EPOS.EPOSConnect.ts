export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://www.eposaudio.com/globalassets/abc---master-blocks-uk-fallback/epos-build/epos/files/software/epos-connect/epos-connect-8.7.0/eposconnect_8.7.0.52713.exe',
		'https://www.eposaudio.com/globalassets/abc---master-blocks-uk-fallback/epos-build/epos/files/software/epos-connect/epos-connect-8.7.0/eposconnect_8.7.0_msi.zip',
	],
});
