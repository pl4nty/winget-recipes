export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwarecompanions.com/standardupdate.html',
		regex: /Download ViewCompanion Standard version (?<version>(?<major>\d+)\.\d+) 32-bit/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.softwarecompanions.no/vc{captures.major}/vc{version|.|}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.softwarecompanions.no/vc{captures.major}/vc{version|.|}x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.softwarecompanions.com/standardupdate.html',
	},
});
