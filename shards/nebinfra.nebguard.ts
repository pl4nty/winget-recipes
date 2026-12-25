export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nebinfra',
		repo: 'nebguard-dist',
	},
	urls: [
		'https://github.com/nebinfra/nebguard-dist/releases/download/v{version}/nebguard_{version}_windows_amd64.zip',
		'https://github.com/nebinfra/nebguard-dist/releases/download/v{version}/nebguard_{version}_windows_arm64.zip',
	],
});
