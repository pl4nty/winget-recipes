export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/7952/',
		regex: /<title>Dns Jumper\s+v(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.sordum.org/files/download/dns-jumper/DnsJumper.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sordum.org/7952/',
	},
	replace: true,
});
