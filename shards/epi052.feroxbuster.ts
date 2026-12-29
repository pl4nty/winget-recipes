export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'epi052',
		repo: 'feroxbuster',
	},
	urls: [
		'https://github.com/epi052/feroxbuster/releases/download/v{version}/x86-windows-feroxbuster.exe.zip',
		'https://github.com/epi052/feroxbuster/releases/download/v{version}/x86_64-windows-feroxbuster.exe.zip',
	],
});
