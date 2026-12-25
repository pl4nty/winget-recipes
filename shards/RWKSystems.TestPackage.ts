export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RWK-Systems',
		repo: 'test-package',
	},
	urls: [
		'https://github.com/RWK-Systems/test-package/releases/download/{github.rawTag}/TestPackageSetup.exe',
	],
});
