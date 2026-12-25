export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TakeshiArai-18',
		repo: 'Sumifold',
	},
	urls: [
		'https://github.com/TakeshiArai-18/Sumifold/releases/download/v{version}/Sumifold_{version}_x64-setup.exe',
	],
});
