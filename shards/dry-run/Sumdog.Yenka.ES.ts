export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://yenka.com/yenka-home-installers/',
		regex: /installers\/yenka_(\d+(?:_\d+)+)_ES\.msi/i,
	},
	urls: ['https://www.yenka.com/hubfs/yenka/installers/yenka_{version}_ES.msi'],
});
