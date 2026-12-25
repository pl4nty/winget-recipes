export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShortArrow',
		repo: 'runex',
	},
	urls: [
		'https://github.com/ShortArrow/runex/releases/download/v{version}/runex-x86_64-pc-windows-msvc.zip',
	],
});
