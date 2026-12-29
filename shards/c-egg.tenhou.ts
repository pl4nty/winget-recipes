export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://tenhou.net/1/tenhou-win.msi'],
		regex: /\/tenhou-win(?<major>\d)(?<minor>\d)(?<patch>\d)\.msi$/i,
	},
	version: '{version}.{captures.minor}.{captures.patch}.0',
	urls: [
		{
			url: 'https://tenhou.net/1/tenhou-win{version}{captures.minor}{captures.patch}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
