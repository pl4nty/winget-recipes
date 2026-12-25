export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://get.webpkiplugin.com/Downloads/2.12.3/setup-win-pt'],
		regex: /\/WebPkiSetup_(\d+(?:\.\d+)+)_pt\.msi$/i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://blob.lacuna.net/webpki/WebPkiSetup_{version}_pt.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
