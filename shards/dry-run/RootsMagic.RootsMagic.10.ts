export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://community.rootsmagic.com/t/rootsmagic-update-history/6700.json',
		regex: /\\u003cstrong\\u003e(?<version>10\.\d+\.\d+) - /i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://files.rootsmagic.com/RM10/RootsMagic10Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://files.rootsmagic.com/RM10/RootsMagic10SetupX64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://community.rootsmagic.com/t/rootsmagic-update-history/6700',
	},
	replace: true,
});
