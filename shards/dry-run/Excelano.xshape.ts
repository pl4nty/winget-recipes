export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'xshape',
	},
	urls: [
		'https://github.com/excelano/xshape/releases/download/v{version}/xshape-x86_64-pc-windows-msvc.zip',
	],
});
