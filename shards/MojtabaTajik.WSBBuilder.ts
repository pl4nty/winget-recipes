export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'file',
	},
	github: {
		owner: 'MojtabaTajik',
		repo: 'WSBBuilder',
	},
	urls: [
		{
			url: 'https://github.com/MojtabaTajik/WSBBuilder/releases/download/{github.rawTag}/WSBBuilder.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
