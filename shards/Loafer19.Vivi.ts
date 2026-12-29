export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Loafer19',
		repo: 'vivi',
	},
	urls: [
		'https://github.com/Loafer19/vivi/releases/download/v{version}/vivi-{version}-windows-x64-setup.exe',
		'https://github.com/Loafer19/vivi/releases/download/v{version}/vivi-{version}-windows-arm64-setup.exe',
	],
});
