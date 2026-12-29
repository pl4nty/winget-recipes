export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'radareorg',
		repo: 'iaito',
	},
	urls: [
		'https://github.com/radareorg/iaito/releases/download/{version}/iaito-{version}-w64.zip',
	],
});
