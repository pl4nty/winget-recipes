export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'albersonmiranda',
		repo: 'rpkg-rs',
	},
	urls: [
		'https://github.com/albersonmiranda/rpkg-rs/releases/download/{github.rawTag}/rpkg-x86_64-pc-windows-msvc.msi',
	],
});
