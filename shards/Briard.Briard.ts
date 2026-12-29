export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://briard.io/docs/install/',
		regex: /v(\d+\.\d+\.\d+b\d+c\d+d\d+)\/briard-store-setup\.exe/i,
	},
	urls: ['https://get.briard.io/setup/v{version}/briard-store-setup.exe'],
});
