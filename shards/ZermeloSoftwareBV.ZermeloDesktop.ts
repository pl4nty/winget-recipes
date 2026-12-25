export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.zermelo.nl/downloads/files/laatste-desktopversie',
		regex:
			/downloads\.zermelo\.nl\/programmas\/zermelo64-(?<year>\d+)-(?<month>\d+)-(?<patch>\d+)-setup\.exe/i,
	},
	version: '{captures.year}.{captures.month}.{captures.patch}',
	urls: [
		'https://downloads.zermelo.nl/programmas/zermelo64-{captures.year}-{captures.month}-{captures.patch}-setup.exe',
	],
});
