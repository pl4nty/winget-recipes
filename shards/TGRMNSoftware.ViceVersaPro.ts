export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tgrmn.com/web/download.htm',
		regex:
			/ViceVersa PRO <span[^>]*>v(?<version>\d+)<\/span> <span[^>]*>build \k<version>(?<a>\d)(?<b>\d)(?<c>\d)<\/span>/i,
	},
	version: '{version}.{captures.a}.{captures.b}.{captures.c}',
	urls: [
		{
			url: 'https://www.tgrmn.com/web/downloads/vvpro{captures.version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.tgrmn.com/web/downloads/vvpro{captures.version}-64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.tgrmn.com/web/download.htm',
	},
});
