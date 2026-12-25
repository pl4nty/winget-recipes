export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myselfrxvi',
		repo: 'sysfetchme',
	},
	urls: [
		'https://github.com/myselfrxvi/sysfetchme/releases/download/v{version}/sysfetchme-windows-amd64.exe',
	],
});
