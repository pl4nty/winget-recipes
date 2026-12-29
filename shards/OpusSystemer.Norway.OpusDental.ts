export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.opusdental.com/no/nedlastinger',
		regex: /Opus Dental og OpusMessageService - Versjon (\d+(?:\.\d+)+)<\/h3>/i,
	},
	urls: [
		{
			url: 'https://ftp3.opusdental.se/no/OpusDental{version|.|}norway.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
