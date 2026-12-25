export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sulkyjp',
		repo: 'zenithFiler_update',
	},
	urls: [
		'https://github.com/sulkyjp/zenithFiler_update/releases/download/{github.rawTag}/ZenithFiler_v{version}.zip',
	],
});
