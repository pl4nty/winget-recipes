export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.lenovo.com/consumer/options/dock_manager_readme.txt',
		regex: /Version:\s+(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://download.lenovo.com/consumer/options/dockmanager_{version}_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
