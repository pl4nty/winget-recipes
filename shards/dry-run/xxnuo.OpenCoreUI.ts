export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xxnuo',
		repo: 'open-coreui',
	},
	urls: [
		'https://github.com/xxnuo/open-coreui/releases/download/v{version}/open-coreui-{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/xxnuo/open-coreui/releases/download/v{version}/open-coreui-{version}-aarch64-pc-windows-msvc.exe',
	],
});
