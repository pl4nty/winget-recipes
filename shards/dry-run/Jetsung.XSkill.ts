export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jetsung',
		repo: 'xskill',
	},
	urls: [
		'https://github.com/jetsung/xskill/releases/download/v{version}/xskill-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/jetsung/xskill/releases/download/v{version}/xskill-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
