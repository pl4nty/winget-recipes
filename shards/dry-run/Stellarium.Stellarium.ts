export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stellarium',
		repo: 'stellarium',
	},
	urls: [
		'https://github.com/Stellarium/stellarium/releases/download/v{version}/stellarium-{version}-qt6-win64.exe',
		'https://github.com/Stellarium/stellarium/releases/download/v{version}/stellarium-{version}-qt6-arm64.exe',
	],
});
