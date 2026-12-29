export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clevotec',
		repo: 'clevershim',
	},
	urls: [
		'https://github.com/clevotec/clevershim/releases/download/v{version}/clevershim-x86_64-pc-windows-msvc.exe',
	],
});
