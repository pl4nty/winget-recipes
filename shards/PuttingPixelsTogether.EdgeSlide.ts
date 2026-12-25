export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'puttingpixelstogether-ops',
		repo: 'edgeslide',
	},
	urls: [
		'https://github.com/puttingpixelstogether-ops/edgeslide/releases/download/v{version}/EdgeSlide-Portable.exe',
	],
});
