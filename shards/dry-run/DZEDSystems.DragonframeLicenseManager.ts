export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dragonframe.com/downloads/',
		regex: /download\/DragonframeLicenseManager_(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://www.dragonframe.com/download/DragonframeLicenseManager_{version}-Setup.exe'],
});
