export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ente',
		repo: 'photos-desktop',
	},
	urls: [
		'https://github.com/ente/photos-desktop/releases/download/v{version}/ente-{version}.exe',
		'https://github.com/ente/photos-desktop/releases/download/v{version}/ente-{version}-x64.exe',
		'https://github.com/ente/photos-desktop/releases/download/v{version}/ente-{version}-arm64.exe',
	],
});
