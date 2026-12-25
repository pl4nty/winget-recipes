export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TobseF',
		repo: 'SVGPaw',
	},
	urls: [
		'https://github.com/TobseF/SVGPaw/releases/download/v{version}/svgpaw-{version}-win-x64.msi',
	],
});
