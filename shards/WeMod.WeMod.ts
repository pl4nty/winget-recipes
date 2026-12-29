export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.wemod.com/client/channels/stable/releases/latest'],
		regex: /\/stable\/Wand-(\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://storage-cdn.wemod.com/app/releases/stable/Wand-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
