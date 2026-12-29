export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'baldbeardedbuilder',
		repo: 'WalkThisWay',
	},
	urls: [
		'https://github.com/baldbeardedbuilder/WalkThisWay/releases/download/{version}/WalkThisWay_{version}.0_arm64.msix',
		'https://github.com/baldbeardedbuilder/WalkThisWay/releases/download/{version}/WalkThisWay_{version}.0_x64.msix',
	],
});
