export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'X-Hax',
		repo: 'SA-Mod-Manager',
	},
	urls: [
		'https://github.com/X-Hax/SA-Mod-Manager/releases/download/{version}/release_x86.zip',
		'https://github.com/X-Hax/SA-Mod-Manager/releases/download/{version}/release_x64.zip',
	],
});
