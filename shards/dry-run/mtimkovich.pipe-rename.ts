export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcusbuffett',
		repo: 'pipe-rename',
	},
	urls: [
		'https://github.com/marcusbuffett/pipe-rename/releases/download/{version}/renamer-{version}-x86_64-pc-windows-msvc.exe',
	],
});
