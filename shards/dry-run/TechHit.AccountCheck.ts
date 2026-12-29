export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.techhit.com/FromAccountCheck/download.html',
		regex: /\s*version\s*\(v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.techhit.com/download/AccountCheck2_setup.exe',
		'https://www.techhit.com/download/AccountCheck2_admin_setup.exe',
	],
});
