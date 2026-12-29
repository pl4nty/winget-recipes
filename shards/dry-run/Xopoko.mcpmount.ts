export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xopoko',
		repo: 'mcpmount',
	},
	urls: [
		'https://github.com/Xopoko/mcpmount/releases/download/v{version}/mcpmount-{version}-x86_64-pc-windows-msvc.zip',
	],
});
