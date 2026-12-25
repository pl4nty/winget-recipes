export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskinternals.com/linux-reader/',
		regex: /"name":"Linux Reader","softwareVersion":"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://eu.diskinternals.com/download/Linux_Reader.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
