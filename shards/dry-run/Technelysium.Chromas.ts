export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://technelysium.com.au/wp/chromas/',
		regex: /Download Chromas ([\d.]+) \(free\)/i,
	},
	urls: ['https://www.technelysium.com.au/Chromas{version|.|}Setup.exe'],
});
