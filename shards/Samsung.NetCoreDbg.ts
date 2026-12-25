export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Samsung',
		repo: 'netcoredbg',
	},
	urls: ['https://github.com/Samsung/netcoredbg/releases/download/{version}/netcoredbg-win64.zip'],
});
