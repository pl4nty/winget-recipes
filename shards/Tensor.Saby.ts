export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.saby.ru/SabyDesktop/master/win32/version.txt',
		regex: /^(\d+(?:\.\d+){2})\s*$/i,
	},
	version: '{version}.0',
	urls: ['https://update.saby.ru/SabyDesktop/master/win32/saby-setup-full.msi'],
	replace: true,
});
