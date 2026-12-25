export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sinelaw',
		repo: 'fresh',
	},
	urls: [
		'https://github.com/sinelaw/fresh/releases/download/v{version}/fresh-editor-x86_64-pc-windows-msvc.zip',
		'https://github.com/sinelaw/fresh/releases/download/v{version}/fresh-editor-aarch64-pc-windows-msvc.zip',
	],
});
