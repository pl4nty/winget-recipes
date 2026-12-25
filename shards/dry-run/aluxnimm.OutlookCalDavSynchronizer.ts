export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aluxnimm',
		repo: 'outlookcaldavsynchronizer',
	},
	urls: [
		'https://github.com/aluxnimm/outlookcaldavsynchronizer/releases/download/v{version}/OutlookCalDavSynchronizer-{version}.zip',
	],
});
