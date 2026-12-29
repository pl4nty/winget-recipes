export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://justgetflux.com/news/pages/v4/readme/',
		regex: /-\d+">version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://justgetflux.com/flux-setup{version|.|-}.exe'],
});
