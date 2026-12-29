export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.testfully.io/desktop/updater-prod.json',
		regex: /(?<link>https:[^"]*?Testfully_(?<version>\d+(?:\.\d+)+)_x64_en-US\.msi)/,
	},
	urls: ['{captures.link}'],
});
