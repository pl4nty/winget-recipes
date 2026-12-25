export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SuperCuber',
		repo: 'dotter',
	},
	urls: [
		'https://github.com/SuperCuber/dotter/releases/download/v{version}/dotter-windows-x64-msvc.exe',
	],
});
