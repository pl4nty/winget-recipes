export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axes4.com/en/download',
		regex:
			/href="(?<url>https:\/\/www\.axes4\.com\/_Resources\/Persistent\/[0-9a-f/]+\/axesSlide\.Setup\.(?<version>\d+(?:[._]\d+)+)\.exe)"[^>]*>Download axesSlide<\/a>/i,
	},
	version: '{version|_|.}.0',
	urls: [
		{
			url: '{captures.url}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
