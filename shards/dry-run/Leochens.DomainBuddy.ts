export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Leochens',
		repo: 'domain-buddy',
	},
	urls: [
		'https://github.com/Leochens/domain-buddy/releases/download/v{version}/Domain-Buddy_{version}_x64-setup.exe',
	],
});
