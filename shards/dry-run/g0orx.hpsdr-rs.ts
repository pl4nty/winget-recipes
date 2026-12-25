export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'g0orx',
		repo: 'hpsdr-rs',
	},
	urls: [
		'https://github.com/g0orx/hpsdr-rs/releases/download/v{version}/hpsdr-rs-{version}-x86_64.msi',
	],
});
