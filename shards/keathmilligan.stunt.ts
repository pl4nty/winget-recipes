export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keathmilligan',
		repo: 'stunt',
	},
	urls: [
		'https://github.com/keathmilligan/stunt/releases/download/{github.rawTag}/stunt-{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/keathmilligan/stunt/releases/download/{github.rawTag}/stunt-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/keathmilligan/stunt/releases/download/{github.rawTag}/stunt-{version}-x86_64.msi',
	],
});
