export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cgi.ptvgroup.com/json/downloads-en.json',
		regex: /Setup_VISTRO_(\d+\.\d+-\d+)_x64\.exe/i,
	},
	urls: ['https://cgi.ptvgroup.com/visionSetups/Setups/VISTRO/270/Setup_VISTRO_{version}_x64.exe'],
});
