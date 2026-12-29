export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.havysoft.cl/masstube.html',
		regex: /\/download\/v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.havysoft.cl/download/MT-Install.zip'],
});
