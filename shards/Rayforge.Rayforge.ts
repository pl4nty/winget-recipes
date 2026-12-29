export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rayforge-org',
		repo: 'rayforge',
	},
	urls: [
		'https://github.com/rayforge-org/rayforge/releases/download/{version}/rayforge-v{version}-installer.exe',
	],
});
