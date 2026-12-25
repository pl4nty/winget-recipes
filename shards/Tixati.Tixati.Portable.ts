export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.tixati.com/',
		regex:
			/tixati-(?<version>\d+\.\d+-\d+)\.portable\.zip"(?![\s\S]*tixati-\d+\.\d+-\d+\.portable\.zip")/i,
	},
	urls: [
		{
			url: 'https://download.tixati.com/tixati-{version}.portable.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['tixati_Windows32bit.exe'],
		},
		{
			url: 'https://download.tixati.com/tixati-{version}.portable.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['tixati_Windows64bit.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.tixati.com/news/',
	},
});
