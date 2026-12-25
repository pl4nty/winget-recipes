export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mapillary',
		repo: 'mapillary_tools',
	},
	urls: [
		'https://github.com/mapillary/mapillary_tools/releases/download/v{version}/mapillary_tools-{version}-win-32bit.exe',
		'https://github.com/mapillary/mapillary_tools/releases/download/v{version}/mapillary_tools-{version}-win-64bit.exe',
	],
});
