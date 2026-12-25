export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'putnam',
		repo: 'binmerge',
	},
	urls: [
		'https://github.com/putnam/binmerge/releases/download/{github.rawTag}/binmerge-{version}-win64.zip',
	],
});
