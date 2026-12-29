export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'canokeys',
		repo: 'canokey-manager',
	},
	urls: [
		'https://github.com/canokeys/canokey-manager/releases/download/v{version}/ckman-x86_64-pc-windows-msvc.zip',
	],
});
