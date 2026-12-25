export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ColdSand803',
		repo: 'dsh-desktop',
	},
	urls: [
		'https://github.com/ColdSand803/dsh-desktop/releases/download/v{version}/DSH.Desktop_{version}_x64-setup.exe',
	],
});
