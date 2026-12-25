export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loonghao',
		repo: 'msvc-kit',
	},
	urls: [
		'https://github.com/loonghao/msvc-kit/releases/download/v{version}/msvc-kit-x86_64-windows.exe',
	],
});
