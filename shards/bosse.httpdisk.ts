export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.accum.se/~bosse/httpdisk/',
		regex: /href="httpdisk-(\d+(?:\.\d+)*)\.zip"/i,
	},
	urls: [
		{
			url: 'https://www.accum.se/~bosse/httpdisk/httpdisk-{version}.zip',
			nestedInstallerMatches: ['exe/Release/x64/httpdisk.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.accum.se/~bosse/',
	},
});
