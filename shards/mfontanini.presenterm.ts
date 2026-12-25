export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mfontanini',
		repo: 'presenterm',
	},
	urls: [
		'https://github.com/mfontanini/presenterm/releases/download/v{version}/presenterm-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/mfontanini/presenterm/releases/download/v{version}/presenterm-{version}-i686-pc-windows-msvc.zip',
	],
});
