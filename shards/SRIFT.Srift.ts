export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://srift.app/',
		regex: /"softwareVersion":"(\d+\.\d+\.\d+)"/i,
	},
	urls: ['https://srift.app/dl/{version}/win-x64/srift.exe'],
});
