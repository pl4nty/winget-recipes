export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'doublecmd',
		repo: 'doublecmd',
	},
	urls: [
		'https://github.com/doublecmd/doublecmd/releases/download/v{version}/doublecmd-{version}.i386-win32.msi',
		'https://github.com/doublecmd/doublecmd/releases/download/v{version}/doublecmd-{version}.x86_64-win64.msi',
	],
});
