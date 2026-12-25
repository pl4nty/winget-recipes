export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crate-ci',
		repo: 'typos',
	},
	urls: [
		'https://github.com/crate-ci/typos/releases/download/v{version}/typos-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
