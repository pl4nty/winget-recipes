export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visualsvn.com/server/download/',
		regex: /\/files\/VisualSVN-Repository-Configurator-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://www.visualsvn.com/files/VisualSVN-Repository-Configurator-{version}-x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
