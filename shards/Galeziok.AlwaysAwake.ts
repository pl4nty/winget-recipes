export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gynsior',
		repo: 'always-awake',
	},
	urls: [
		'https://github.com/gynsior/always-awake/releases/download/v{version}/AA.exe',
	],
});
