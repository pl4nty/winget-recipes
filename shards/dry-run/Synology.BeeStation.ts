export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://utyautoupdate.synology.com/getUpdate/BeeStationClient?os=windows&bits=64&include_beta=false',
		regex: /(?<link>https?:[^"'\s<>]*?BeeStation-[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
