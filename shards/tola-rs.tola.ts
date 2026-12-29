export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tola-rs',
		repo: 'tola-ssg',
	},
	urls: [
		'https://github.com/tola-rs/tola-ssg/releases/download/v{version}/tola-{version}-x86_64-pc-windows-msvc.zip',
	],
});
