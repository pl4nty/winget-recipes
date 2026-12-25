export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wolfpld',
		repo: 'tracy',
	},
	urls: ['https://github.com/wolfpld/tracy/releases/download/v{version}/windows-{version}.zip'],
});
