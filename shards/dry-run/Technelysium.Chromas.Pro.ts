export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://technelysium.com.au/wp/chromas/',
		regex: /Download ChromasPro ([\d.]+)</i,
	},
	urls: [
		{
			url: 'https://www.technelysium.com.au/ChromasPro{version|.|}Setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
