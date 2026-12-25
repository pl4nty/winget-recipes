export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sysnucleus.com/usbtrace_download.html',
		regex: /Version Info: v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.sysnucleus.com/usbtrace-x86.zip',
			nestedInstallerMatches: ['Installer.exe'],
		},
		{
			url: 'https://www.sysnucleus.com/usbtrace-x64.zip',
			nestedInstallerMatches: ['Installer.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sysnucleus.com/usbtrace_relnotes.html',
	},
});
