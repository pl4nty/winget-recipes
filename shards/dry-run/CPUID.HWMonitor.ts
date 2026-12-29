export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cpuid.com/softwares/hwmonitor.html',
		regex: /hwmonitor\/hwmonitor_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.cpuid.com/hwmonitor/hwmonitor_{version}.exe'],
});
