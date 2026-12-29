export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AccessDevops',
		repo: 'S3Explorer',
	},
	urls: [
		'https://github.com/AccessDevops/S3Explorer/releases/download/v{version}/S3.Explorer_{version}_x64-setup.exe',
		'https://github.com/AccessDevops/S3Explorer/releases/download/v{version}/S3.Explorer_{version}_arm64-setup.exe',
	],
});
