export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nexus-Mods',
		repo: 'Vortex',
	},
	urls: [
		'https://github.com/Nexus-Mods/Vortex/releases/download/v{version}/vortex-setup-{version}.exe',
	],
});
