export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cottrela',
		repo: 'searchmonkey-III',
	},
	urls: [
		'https://github.com/cottrela/searchmonkey-III/releases/download/{github.rawTag}/Searchmonkey_{version}_x64-setup.exe',
		'https://github.com/cottrela/searchmonkey-III/releases/download/{github.rawTag}/Searchmonkey_{version}_x64_en-US.msi',
	],
});
