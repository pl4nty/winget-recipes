export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Theonefolio',
		repo: 'ravkit-releases',
	},
	urls: [
		'https://github.com/Theonefolio/ravkit-releases/releases/download/v{version}/Ravkit_{version}_x64-setup.exe',
	],
});
