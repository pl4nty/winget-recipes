export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MSPaintIDE',
		repo: 'MSPaintIDE',
	},
	urls: [
		{
			url: 'https://github.com/MSPaintIDE/MSPaintIDE/releases/download/v{version}/MSPaintIDE-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
