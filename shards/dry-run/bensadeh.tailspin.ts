export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bensadeh',
		repo: 'tailspin',
	},
	urls: [
		'https://github.com/bensadeh/tailspin/releases/download/{version}/tailspin-x86_64-pc-windows-msvc.zip',
	],
});
