export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.emachineshop.com/free-download/',
		regex: /href="\/ftp\/eMachineShopCAD-WindowsSetup(?<version>(?<yy>\d{2})(?<mm>\d{2}))\.exe"/i,
	},
	version: '20{captures.yy}.{captures.mm}',
	urls: ['https://www.emachineshop.com/ftp/eMachineShopCAD-WindowsSetup{version}.exe'],
});
