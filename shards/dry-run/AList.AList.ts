export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlistGo',
		repo: 'alist',
	},
	urls: [
		'https://github.com/AlistGo/alist/releases/download/v{version}/alist-windows-386.zip',
		'https://github.com/AlistGo/alist/releases/download/v{version}/alist-windows-amd64.zip',
		'https://github.com/AlistGo/alist/releases/download/v{version}/alist-windows-arm64.zip',
	],
});
