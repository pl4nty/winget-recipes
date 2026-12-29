export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://dyna.oasys-software.com/download/',
		regex: /oasys(\d+(?:_\d+)+)_x64_setup\.exe/i,
	},
	urls: ['https://dyna-downloads.oasys-software.com/oasys{version}_x64_setup.exe'],
});
