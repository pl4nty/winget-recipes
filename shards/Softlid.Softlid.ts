export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kindleshard',
		repo: 'Softlid',
	},
	urls: [
		'https://github.com/Kindleshard/Softlid/releases/download/v{version}/Softlid-{version}-setup.exe',
		'https://github.com/Kindleshard/Softlid/releases/download/v{version}/Softlid-{version}-arm64-setup.exe',
	],
});
