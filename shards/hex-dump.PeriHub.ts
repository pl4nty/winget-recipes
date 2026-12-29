export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hex-dump',
		repo: 'perihub',
	},
	urls: [
		'https://github.com/hex-dump/perihub/releases/download/v{version}/PeriHub_{version}_x64-setup.exe',
	],
});
