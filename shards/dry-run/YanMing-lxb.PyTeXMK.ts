export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YanMing-lxb',
		repo: 'PyTeXMK',
	},
	urls: [
		'https://github.com/YanMing-lxb/PyTeXMK/releases/download/v{version}/pytexmk-{version}-windows-x64.zip',
	],
});
