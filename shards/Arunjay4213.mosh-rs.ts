export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arunjay4213',
		repo: 'mosh-rs',
	},
	urls: [
		'https://github.com/Arunjay4213/mosh-rs/releases/download/v{version}/mosh-rs-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/Arunjay4213/mosh-rs/releases/download/v{version}/mosh-rs-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
