export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amine123max',
		repo: 'Monolith',
	},
	urls: [
		'https://github.com/amine123max/Monolith/releases/download/v{version}/Monolith_{version}_x64-setup.exe',
	],
});
