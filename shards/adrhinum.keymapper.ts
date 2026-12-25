export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mamrhein',
		repo: 'keymapper.rs',
	},
	urls: [
		'https://github.com/mamrhein/keymapper.rs/releases/download/{github.rawTag}/keymapper-v{version}-x86_64-pc-windows-msvc-setup.exe',
	],
});
