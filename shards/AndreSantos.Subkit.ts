export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andrerfcsantos',
		repo: 'subkit',
	},
	urls: [
		'https://github.com/andrerfcsantos/subkit/releases/download/{github.rawTag}/subkit_{version}_windows_amd64.zip',
		'https://github.com/andrerfcsantos/subkit/releases/download/{github.rawTag}/subkit_{version}_windows_arm64.zip',
		'https://github.com/andrerfcsantos/subkit/releases/download/{github.rawTag}/subkit_{version}_windows_arm64.msi',
		'https://github.com/andrerfcsantos/subkit/releases/download/{github.rawTag}/subkit_{version}_windows_x64.msi',
	],
});
