export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cgi.ptvgroup.com/json/downloads-en.json',
		regex: /(?<path>VISSIM\/\d+\/Setup_VISSIM_(?<version>\d+\.\d+-\d+)_x64\.exe)/i,
	},
	urls: ['https://cgi.ptvgroup.com/visionSetups/Setups/{captures.path}'],
});
