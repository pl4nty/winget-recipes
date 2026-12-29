export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.rystadenergy.com/downloads',
		regex: /(?<link>https?:[^"'\s<>]*?\d+-cubebrowsersetup_x64_[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
