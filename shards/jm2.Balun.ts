export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jm2',
		repo: 'balun',
	},
	urls: [
		'https://github.com/jm2/balun/releases/download/v{version}/balun-windows-x86_64-setup.exe',
		'https://github.com/jm2/balun/releases/download/v{version}/balun-windows-aarch64-setup.exe',
	],
});
