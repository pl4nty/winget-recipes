export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dividebysandwich',
		repo: 'rat-commander',
	},
	urls: [
		'https://github.com/dividebysandwich/rat-commander/releases/download/v{version}/rc-{version}-x86_64-pc-windows-msvc.msi',
	],
});
