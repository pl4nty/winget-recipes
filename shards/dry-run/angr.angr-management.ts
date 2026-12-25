export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'angr',
		repo: 'angr-management',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/angr/angr-management/releases/download/{github.rawTag}/angr-management-v{version}-win64-x86_64-setup.exe',
	],
});
