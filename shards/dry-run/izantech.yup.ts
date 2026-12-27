export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'izantech',
		repo: 'yup',
	},
	urls: [
		'https://github.com/izantech/yup/releases/download/{github.rawTag}/yup-x86_64-pc-windows-msvc.zip',
		'https://github.com/izantech/yup/releases/download/{github.rawTag}/yup-aarch64-pc-windows-msvc.zip',
	],
	version: 'vv{version}',
});
