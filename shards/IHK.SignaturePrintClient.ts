export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://euz.ihk.de/blueprint/servlet/resource/blob/5635106/2063355f80a8230bfb91ef904daf61b0/signaturanwendung-data.zip',
			nestedInstallerMatches: ['IHKGfISignaturanwendung.msi'],
		},
	],
	state: { source: 'value', value: '{version}' },
});
