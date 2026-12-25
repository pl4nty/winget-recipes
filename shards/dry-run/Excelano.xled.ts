export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'xled',
	},
	urls: [
		'https://github.com/excelano/xled/releases/download/v{version}/xled-x86_64-pc-windows-msvc.zip',
	],
});
