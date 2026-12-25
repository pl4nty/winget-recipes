export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.cyotek.com/cyotek-palette-editor/downloads',
		regex: /setup-cyopaled-(\d+\.\d+\.\d+\.\d+)\.exe"/i,
	},
	urls: [
		{
			url: 'https://www.cyotek.com/downloads/get/setup-cyopaled-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
