export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://support.engagehealth.uk/support/solutions/articles/48001261559',
		regex: /(?<link>https?:[^"'\s<>]*?EngageAgent\.Installer\.msi)/i,
	},
	urls: ['{captures.link}'],
});
