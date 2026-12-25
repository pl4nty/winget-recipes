export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://channel.io/us/download/windows-64', 'https://channel.io/us/download/windows'],
		regex: /\/releases\/download\/v(\d+(?:\.\d+)+)\/ChannelSetup\.exe$/i,
	},
	urls: [
		{
			url: 'https://github.com/channel-io/channel-desk-windows-x64/releases/download/v{version}/ChannelSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/channel-io/channel-desk-windows/releases/download/v{version}/ChannelSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
