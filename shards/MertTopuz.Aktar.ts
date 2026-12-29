export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getaktar',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/getaktar/desktop/releases/download/v{version}/Aktar_{version}_x64-setup.exe',
	],
});
