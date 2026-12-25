export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://ping-tool.com/',
		regex: /download\/PingTool-english-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://ping-tool.com/download/PingTool-english-{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
