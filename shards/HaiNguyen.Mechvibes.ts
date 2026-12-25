export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hainguyents13',
		repo: 'mechvibes',
	},
	urls: [
		'https://github.com/hainguyents13/mechvibes/releases/download/{github.rawTag}/Mechvibes-{version}-Setup-x64.exe',
	],
});
