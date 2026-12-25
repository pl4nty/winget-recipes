export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ramdor',
		repo: 'Thetis',
	},
	urls: ['https://github.com/ramdor/Thetis/releases/download/v{version}/Thetis-v{version}.x64.msi'],
});
