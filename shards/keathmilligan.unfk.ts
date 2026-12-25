export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keathmilligan',
		repo: 'unfk',
	},
	urls: [
		'https://github.com/keathmilligan/unfk/releases/download/{github.rawTag}/unfk-{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/keathmilligan/unfk/releases/download/{github.rawTag}/unfk-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/keathmilligan/unfk/releases/download/{github.rawTag}/unfk-{version}-x86_64.msi',
	],
});
