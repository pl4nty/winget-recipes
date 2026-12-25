export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'remcostoeten',
		repo: 'dora',
	},
	urls: [
		'https://github.com/remcostoeten/dora/releases/download/v{version}/Dora_{version}_x64-setup.exe',
	],
});
