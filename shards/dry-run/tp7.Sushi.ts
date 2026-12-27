export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tp7',
		repo: 'Sushi',
		method: 'api-list',
		kind: 'all',
	},
	urls: ['https://github.com/tp7/Sushi/releases/download/{version}/Sushi.{version}.zip'],
});
