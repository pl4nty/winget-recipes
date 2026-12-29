export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://support.thunderheadeng.com/release-notes/pathfinder/2025/2025-1/',
		regex: /(?<link>https?:[^"'\s<>]*?Pathfinder-[\d._-]+-x64-en\.msi)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
