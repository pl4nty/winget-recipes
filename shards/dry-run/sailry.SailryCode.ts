export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sailry',
		repo: 'sailry-code',
	},
	urls: [
		'https://github.com/sailry/sailry-code/releases/download/v{version}/Sailry-x86_64-pc-windows-msvc-setup.exe',
	],
});
