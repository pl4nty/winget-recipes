export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StackTao',
		repo: 'DropDrawer',
	},
	urls: [
		'https://github.com/StackTao/DropDrawer/releases/download/v{version}/DropDrawer-Windows-x64-Setup.exe',
	],
});
