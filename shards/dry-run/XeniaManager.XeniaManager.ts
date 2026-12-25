export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xenia-manager',
		repo: 'xenia-manager',
	},
	urls: [
		'https://github.com/xenia-manager/xenia-manager/releases/download/{version}/xenia_manager.zip',
	],
});
