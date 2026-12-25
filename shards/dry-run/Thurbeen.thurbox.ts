export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Thurbeen',
		repo: 'thurbox',
	},
	urls: [
		'https://github.com/Thurbeen/thurbox/releases/download/v{version}/thurbox-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
