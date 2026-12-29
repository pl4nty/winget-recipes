export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'metinata',
		repo: 'caffeinate',
	},
	urls: [
		'https://github.com/metinata/caffeinate/releases/download/v{version}/caffeinate-x86_64-pc-windows-msvc.zip',
		'https://github.com/metinata/caffeinate/releases/download/v{version}/caffeinate-aarch64-pc-windows-msvc.zip',
	],
});
