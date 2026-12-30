export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.hmcl.net/changelog/stable.html',
		regex: /data-version="(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://cnb.cool/HMCL-dev/HMCL/-/releases/download/v{version}/HMCL-{version}.exe'],
});
