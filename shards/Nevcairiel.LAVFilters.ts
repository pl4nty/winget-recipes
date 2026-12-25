export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nevcairiel',
		repo: 'LAVFilters',
	},
	urls: [
		'https://github.com/Nevcairiel/LAVFilters/releases/download/{version}/LAVFilters-{version}-Installer.exe',
	],
});
