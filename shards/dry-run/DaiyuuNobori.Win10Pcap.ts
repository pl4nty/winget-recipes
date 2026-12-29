export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.win10pcap.org/download/',
		regex: /(?<link>[^"'\s<>]*?Win10Pcap-v[\d._-]+\.msi)/i,
	},
	urls: ['https://www.win10pcap.org/download/{captures.link}'],
});
