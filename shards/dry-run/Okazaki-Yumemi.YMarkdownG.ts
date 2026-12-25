export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Okazaki-Yumemi',
		repo: 'YMarkdownG',
	},
	urls: [
		'https://github.com/Okazaki-Yumemi/YMarkdownG/releases/download/v{version}/YMarkdownG-{version}-Setup-x64.exe',
	],
});
