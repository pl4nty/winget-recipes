export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://xonotic.org/download/',
		regex:
			/in this version please check the <a href="\/posts\/(?<year>\d{4})\/xonotic-[\d-]+-release">release notes<\/a>[\s\S]{0,2000}?dl\.xonotic\.org\/xonotic-(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://dl.xonotic.org/xonotic-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['Xonotic/xonotic-x86.exe'],
		},
		{
			url: 'https://dl.xonotic.org/xonotic-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['Xonotic/xonotic.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://xonotic.org/posts/{captures.year}/xonotic-{version|.|-}-release',
	},
});
