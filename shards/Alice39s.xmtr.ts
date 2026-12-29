export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alice39s',
		repo: 'xmtr',
	},
	urls: [
		'https://github.com/Alice39s/xmtr/releases/download/v{version}/xmtr-x86_64-pc-windows-gnu.zip',
		'https://github.com/Alice39s/xmtr/releases/download/v{version}/xmtr-i686-pc-windows-gnu.zip',
		'https://github.com/Alice39s/xmtr/releases/download/v{version}/xmtr-aarch64-pc-windows-gnullvm.zip',
	],
});
