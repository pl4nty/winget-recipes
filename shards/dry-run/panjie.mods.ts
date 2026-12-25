export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'panjie',
		repo: 'mods',
	},
	urls: [
		'https://github.com/panjie/mods/releases/download/v{version}/mods_{version}_Windows_x86_64.zip',
		'https://github.com/panjie/mods/releases/download/v{version}/mods_{version}_Windows_arm64.zip',
	],
});
