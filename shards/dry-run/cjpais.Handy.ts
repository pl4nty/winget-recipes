export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cjpais',
		repo: 'Handy',
	},
	urls: [
		'https://github.com/cjpais/Handy/releases/download/v{version}/Handy_{version}_x64-setup.exe',
		'https://github.com/cjpais/Handy/releases/download/v{version}/Handy_{version}_x64_en-US.msi',
		'https://github.com/cjpais/Handy/releases/download/v{version}/Handy_{version}_arm64-setup.exe',
		'https://github.com/cjpais/Handy/releases/download/v{version}/Handy_{version}_arm64_en-US.msi',
	],
});
