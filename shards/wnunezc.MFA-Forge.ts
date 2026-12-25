export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wnunezc',
		repo: 'MFA-Forge',
	},
	urls: [
		'https://github.com/wnunezc/MFA-Forge/releases/download/v{version}/MFA-Forge-{version}-x64.msi',
	],
});
