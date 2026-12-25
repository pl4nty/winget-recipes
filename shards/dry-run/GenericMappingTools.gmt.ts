export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GenericMappingTools',
		repo: 'gmt',
	},
	urls: [
		'https://github.com/GenericMappingTools/gmt/releases/download/{version}/gmt-{version}-win64.exe',
	],
});
