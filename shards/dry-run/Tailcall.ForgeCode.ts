export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tailcallhq',
		repo: 'forgecode',
	},
	urls: [
		'https://github.com/tailcallhq/forgecode/releases/download/v{version}/forge-x86_64-pc-windows-msvc.exe',
	],
});
