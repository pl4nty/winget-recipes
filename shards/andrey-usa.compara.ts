export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andrey-usa',
		repo: 'compara',
	},
	urls: [
		'https://github.com/andrey-usa/compara/releases/download/v{version}/compara-x86_64-pc-windows-msvc.zip',
	],
});
