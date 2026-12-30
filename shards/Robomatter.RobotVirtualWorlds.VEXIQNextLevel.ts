export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.robotvirtualworlds.com/',
		regex:
			/href="(?<path>files\/competition-worlds\/RVW_VEXIQ_Next_Level_(?<version>\d+(?:\.\d+)+)\.exe)"/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.robotvirtualworlds.com/{captures.path}',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
