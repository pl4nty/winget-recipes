export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://crazybump.com/',
		regex: /release\/CrazyBumpSetup(?<major>\d)(?<minor>\d+)\.exe/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: [
		{
			url: 'http://crazybump.com/release/CrazyBumpSetup{captures.major}{captures.minor}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
