export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dandandujie',
		repo: 'Grox',
	},
	urls: [
		'https://github.com/dandandujie/Grox/releases/download/v{version}/Grox_{version}_x64-setup.exe',
		'https://github.com/dandandujie/Grox/releases/download/v{version}/Grox_{version}_x64_en-US.msi',
	],
});
