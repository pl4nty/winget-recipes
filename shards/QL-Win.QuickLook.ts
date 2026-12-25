export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QL-Win',
		repo: 'QuickLook',
	},
	urls: ['https://github.com/QL-Win/QuickLook/releases/download/{version}/QuickLook-{version}.msi'],
});
