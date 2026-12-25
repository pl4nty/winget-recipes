export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dinknetwork.com/file/dink_smallwood_hd/',
		regex: /download\/dink_smallwood_hd-(?<major>\d+)_(?<minor>\d+)\.exe/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: [
		{
			url: 'https://www.dinknetwork.com/download/dink_smallwood_hd-{captures.major}_{captures.minor}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
