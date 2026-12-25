export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jenius-apps',
		repo: 'nightingale-rest-api-client',
	},
	urls: [
		'https://github.com/jenius-apps/nightingale-rest-api-client/releases/download/{github.rawTag}/Nightingale_{version}.0_x64_ARM64.msixbundle',
	],
});
