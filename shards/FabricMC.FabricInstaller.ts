export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://meta.fabricmc.net/v2/versions/installer',
		path: '0.version',
	},
	urls: [
		{
			url: 'https://maven.fabricmc.net/net/fabricmc/fabric-installer/{version}/fabric-installer-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
