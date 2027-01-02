export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nimble-123',
		repo: 'skills-hub',
	},
	urls: [
		'https://github.com/nimble-123/skills-hub/releases/download/v{version}/skills-hub_{version}_x64-setup.exe',
	],
});
