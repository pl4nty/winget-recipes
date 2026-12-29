export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cgi.ptvgroup.com/json/downloads-en.json',
		regex: /Setup_VISUM_(\d+\.\d+-\d+)_x64\.exe/i,
	},
	urls: ['https://cgi.ptvgroup.com/visionSetups/Setups/VISUM/270/Setup_VISUM_{version}_x64.exe'],
});
