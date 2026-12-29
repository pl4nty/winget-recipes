export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coherentgraphics',
		repo: 'cpdf-binaries',
	},
	urls: [
		'https://github.com/coherentgraphics/cpdf-binaries/raw/refs/tags/{github.rawTag}/Windows-64bit/cpdf.exe',
		'https://github.com/coherentgraphics/cpdf-binaries/raw/refs/tags/{github.rawTag}/Windows-32bit/cpdf.exe',
	],
});
