export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navrat.name/zpracovani-vysledku',
		regex: /download\.navrat\.name\/lezeni\/RemoteBoulderTimer_v(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		{
			url: 'https://download.navrat.name/lezeni/RemoteBoulderTimer_v{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
