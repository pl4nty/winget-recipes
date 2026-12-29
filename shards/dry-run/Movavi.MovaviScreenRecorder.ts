export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://content.movavi.com/sparkle/sr/win/x86_64/appcast/appcast.xml',
		regex: /<enclosure url="(?<link>[^"]+)"\s+sparkle:version="(?<version>[\d.]+)"/i,
	},
	urls: ['{captures.link}'],
});
