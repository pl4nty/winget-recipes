export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.routeconverter.com/downloads/',
		regex: /<p class="dlc-facts">RouteConverter (?<version>\d+(?:\.\d+)+) /i,
	},
	urls: [
		{
			url: 'https://releases.routeconverter.com/previous-releases/{version}/RouteConverterWindows.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		source: 'github',
		owner: 'cpesch',
		repo: 'RouteConverter',
		tag: '{version}',
		cleanup: false,
	},
});
