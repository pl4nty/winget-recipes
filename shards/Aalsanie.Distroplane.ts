export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aalsanie',
		repo: 'distroplane',
	},
	urls: [
		'https://github.com/aalsanie/distroplane/releases/download/v{version}/distroplane_{version}_windows_amd64.msi',
		'https://github.com/aalsanie/distroplane/releases/download/v{version}/distroplane_{version}_windows_arm64.msi',
	],
});
