export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://links.extensis.com/extensis_connect/ec_latest?language=en&platform=win'],
		regex: /ExtensisConnect-W-(\d+(?:-\d+)+)\.zip/i,
	},
	version: '{version|-|.}',
	urls: [
		{
			url: 'https://bin.extensis.com/ExtensisConnect-W-{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
