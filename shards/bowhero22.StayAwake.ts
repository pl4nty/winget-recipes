export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bowhero22',
		repo: 'StayAwake',
	},
	urls: [
		'https://github.com/bowhero22/StayAwake/releases/download/v{version}/StayAwake-{version}.msi',
	],
});
