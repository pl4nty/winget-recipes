export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://technelysium.com.au/wp/chromas/',
		regex: /Download ChromasPro ([\d.]+)</i,
	},
	urls: ['https://www.technelysium.com.au/ChromasPro{version|.|}Setup.exe'],
});
