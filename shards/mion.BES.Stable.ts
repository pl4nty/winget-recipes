export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mion.yosei.fi/BES/',
		regex: /href="\/archive\/BES\/bes_(?<version>\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: [
		{
			url: 'https://mion.yosei.fi/archive/BES/bes_{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
