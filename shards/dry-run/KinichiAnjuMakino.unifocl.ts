export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kiankinakomochi',
		repo: 'unifocl',
	},
	urls: [
		'https://github.com/Kiankinakomochi/unifocl/releases/download/v{version}/unifocl-{version}-win-x64.zip',
	],
});
