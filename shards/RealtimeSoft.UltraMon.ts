export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.realtimesoft.com/ultramon/download.asp',
		regex: /UltraMon_(\d+(?:\.\d+)+)_en_x64\.msi/i,
	},
	urls: [
		{
			url: 'https://www.realtimesoft.com/files/UltraMon_{version}_en_x32.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.realtimesoft.com/files/UltraMon_{version}_en_x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.realtimesoft.com/ultramon/relnotes/{version}.asp',
	},
});
