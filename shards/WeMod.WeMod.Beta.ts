export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.wemod.com/client/channels/beta/releases/latest'],
		regex: /\/beta\/Wand-(\d+(?:\.\d+)+-beta\d+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://storage-cdn.wemod.com/app/releases/beta/Wand-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
