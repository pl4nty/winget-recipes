export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.glenn.delahoy.com/desktopinfo/',
		regex: /DesktopInfo(?<version>(?<major>\d)(?<minor>\d{2})(?<patch>\d))\.exe/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}',
	urls: ['https://www.glenn.delahoy.com/downloads/desktopinfo/DesktopInfo{version}.exe'],
});
