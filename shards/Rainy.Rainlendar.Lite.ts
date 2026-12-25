export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.rainlendar.net/',
		regex: /\/download\/(\d+(?:\.\d+)+)\/Rainlendar-Lite-[\d.]+-64bit\.exe/i,
	},
	urls: ['https://www.rainlendar.net/download/{version}/Rainlendar-Lite-{version}-64bit.exe'],
});
