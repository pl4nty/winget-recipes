export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://support.thunderheadeng.com/release-notes/pyrosim/2025/2025-1/',
		regex: /(?<link>https?:[^"'\s<>]*?PyroSim-[\d._-]+-x64-en\.msi)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
