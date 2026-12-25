export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axialis.com/download/cw.html',
		regex: /"softwareVersion":"(?<version>\d+)\.(?<minor>\d)\.(?<patch>\d)\.\d+"/i,
	},
	version: '{version}.{captures.minor}{captures.patch}',
	urls: [
		{
			url: 'https://www.axialis.com/downloads/CursorWorkshop-Pro.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
