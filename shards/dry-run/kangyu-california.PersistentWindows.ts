export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kangyu-california',
		repo: 'PersistentWindows',
	},
	urls: [
		'https://github.com/kangyu-california/PersistentWindows/releases/download/{version}/PersistentWindows{version}.zip',
	],
});
