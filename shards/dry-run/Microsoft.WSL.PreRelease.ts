export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'WSL',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/microsoft/WSL/releases/download/{version}/wsl.{version}.0.x64.msi',
		'https://github.com/microsoft/WSL/releases/download/{version}/wsl.{version}.0.arm64.msi',
	],
});
