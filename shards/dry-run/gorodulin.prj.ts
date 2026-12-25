export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gorodulin',
		repo: 'prj',
	},
	urls: [
		'https://github.com/gorodulin/prj/releases/download/v{version}/prj-windows-amd64.exe',
		'https://github.com/gorodulin/prj/releases/download/v{version}/prj-windows-arm64.exe',
	],
});
