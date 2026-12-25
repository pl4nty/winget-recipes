export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlistGo',
		repo: 'desktop-release',
	},
	urls: [
		'https://github.com/AlistGo/desktop-release/releases/download/v{version}/alist-desktop_{version}_x64-setup.exe',
		'https://github.com/AlistGo/desktop-release/releases/download/v{version}/alist-desktop_{version}_arm64-setup.exe',
		'https://github.com/AlistGo/desktop-release/releases/download/v{version}/alist-desktop_{version}_x64_en-US.msi',
	],
});
