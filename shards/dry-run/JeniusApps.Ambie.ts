export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jenius-apps',
		repo: 'ambie',
	},
	urls: [
		'https://github.com/jenius-apps/ambie/releases/download/v{version}/Ambie_{version}.0_x64_ARM64.msixbundle',
	],
});
