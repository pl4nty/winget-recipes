export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kristofferR',
		repo: 'IPTVChecker',
	},
	urls: [
		{
			url: 'https://github.com/kristofferR/IPTVChecker/releases/download/v{version}/IPTV.Checker_{version}_win_x64_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/kristofferR/IPTVChecker/releases/download/v{version}/IPTV.Checker_{version}_win_arm_setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
