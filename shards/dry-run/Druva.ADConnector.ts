export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://downloads.druva.com/insync/js/data.json',
		regex: /(?<link>https?:[^"'\s<>]*?ADConnector-ADConnectorAgent-[\d._-]+\.msi)/i,
	},
	urls: ['{captures.link}'],
});
