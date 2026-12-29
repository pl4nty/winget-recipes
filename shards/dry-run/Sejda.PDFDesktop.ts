export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sejda.com/desktop',
		regex: /sejda-desktop_(\d+(?:\.\d+)+)_x64\.msi/i,
	},
	urls: ['https://downloads.sejda-cdn.com/sejda-desktop_{version}_x64.msi'],
});
