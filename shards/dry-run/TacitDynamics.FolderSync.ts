export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tacitdynamics',
		repo: 'foldersync-desktop-production',
	},
	urls: [
		'https://github.com/tacitdynamics/foldersync-desktop-production/releases/download/{version}/foldersync-desktop-{version}.x64.msix',
	],
});
