export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mun1to',
		repo: 'winshotx',
	},
	urls: [
		'https://github.com/Mun1to/winshotx/releases/download/v{version}/winshotx_{version}_x64-setup.exe',
	],
});
