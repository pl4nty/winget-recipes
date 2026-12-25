export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/9416/',
		regex:
			/<title>PowerRun v(?<version>\d+(?:\.\d+)+)[\s\S]*?<link rel="canonical" href="(?<page>https:\/\/www\.sordum\.org\/9416\/powerrun-v[^"]*)"/i,
	},
	urls: [
		{
			url: 'https://www.sordum.org/files/download/power-run/PowerRun.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['PowerRun/PowerRun.exe'],
		},
		{
			url: 'https://www.sordum.org/files/download/power-run/PowerRun.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['PowerRun/PowerRun_x64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: '{captures.page}',
	},
	replace: true,
});
