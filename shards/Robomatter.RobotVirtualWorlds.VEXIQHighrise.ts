export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.robotvirtualworlds.com/',
		regex:
			/href="(?<path>files\/games\/RVWLevelPack_VEX_Highrise(?<version>\d)(?<minor>\d)(?<patch>\d+)[a-z]?\.exe)"/i,
	},
	version: '{version}.{captures.minor}.{captures.patch}',
	urls: [
		{
			url: 'https://www.robotvirtualworlds.com/{captures.path}',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	replace: true,
});
