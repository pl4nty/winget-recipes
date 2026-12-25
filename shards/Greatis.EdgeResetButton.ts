export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/security/edge-reset-button.htm',
		regex: /The latest version:\s*<br>\s*<b>(?<version>\d+(?:\.\d+)+)\s/i,
	},
	urls: [
		{
			url: 'https://www.greatissoftware.com/edge_reset_button_setup.zip',
			nestedInstallerMatches: ['EdgeResetButton_setup.exe'],
		},
	],
	replace: true,
});
