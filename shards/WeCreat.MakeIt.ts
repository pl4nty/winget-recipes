export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wecreat.com/pages/software',
		regex: /const versions = `(\d+(?:\.\d+)+)&&/i,
	},
	urls: ['https://package.wecreatapp.com/windows/release/WeCreat%20MakeIt!-V{version}.exe'],
});
