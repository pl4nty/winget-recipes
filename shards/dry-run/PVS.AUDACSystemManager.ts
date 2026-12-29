export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://audac.eu/eu/software/audac-system-manager',
		regex: /(?<link>https?:[^"'\s<>]*?AUDAC%\d+System%\d+Manager-[\d._-]+\(win64\)\.msi)/i,
	},
	urls: ['{captures.link}'],
});
