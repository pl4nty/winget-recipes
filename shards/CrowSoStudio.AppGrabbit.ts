export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrowSo',
		repo: 'grabbit-releases',
	},
	urls: [
		'https://github.com/CrowSo/grabbit-releases/releases/download/v{version}/AppGrabbitSetup.exe',
	],
});
