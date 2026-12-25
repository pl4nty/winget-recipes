export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visual-planning.com/en/support-portal/vpdesk-new-launcher',
		regex: /\/mediavp\/VPDeskLauncher-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		{
			url: 'https://www.visual-planning.com/mediavp/VPDeskLauncher-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
