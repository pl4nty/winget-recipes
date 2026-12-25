export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pdfarranger',
		repo: 'pdfarranger',
	},
	urls: [
		'https://github.com/pdfarranger/pdfarranger/releases/download/{version}/pdfarranger-{version}-windows-installer.msi',
	],
});
