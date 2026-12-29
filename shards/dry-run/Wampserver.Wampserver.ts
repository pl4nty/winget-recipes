export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wampserver.aviatechno.net/?changelog=afficher',
		regex: /install\/wampserver(\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: ['https://wampserver.aviatechno.net/files/install/wampserver{version}_x64.exe'],
});
