export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eza-community',
		repo: 'eza',
	},
	urls: [
		'https://github.com/eza-community/eza/releases/download/v{version}/eza.exe_x86_64-pc-windows-gnu.zip',
	],
});
