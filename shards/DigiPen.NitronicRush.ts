export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://nitronic-rush.com/download-game/',
		regex:
			/href="http:\/\/nr\.jordanhemenway\.com\/NitronicRush_setup_(?<version>(?<year>\d{4})(?<month>\d{2})(?<day>\d{2})\.(?<build>\d+))\.exe"/i,
	},
	version: '{captures.year}.{captures.month}.{captures.day}.{captures.build}',
	urls: ['http://nr.jordanhemenway.com/NitronicRush_setup_{version}.exe'],
});
