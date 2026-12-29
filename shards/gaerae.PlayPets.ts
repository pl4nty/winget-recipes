export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gaerae',
		repo: 'playpets',
	},
	urls: [
		'https://github.com/gaerae/playpets/releases/download/v{version}/PlayPets_{version}_windows-x64-setup.exe',
		'https://github.com/gaerae/playpets/releases/download/v{version}/PlayPets_{version}_windows-arm64-setup.exe',
	],
});
