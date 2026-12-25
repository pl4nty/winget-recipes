export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UtmostBoundary',
		repo: 'hijri',
	},
	urls: [
		'https://github.com/UtmostBoundary/hijri/releases/download/v{version}/hijri-x86_64-pc-windows-msvc.zip',
	],
});
