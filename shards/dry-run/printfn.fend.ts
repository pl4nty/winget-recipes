export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'printfn',
		repo: 'fend',
	},
	urls: [
		'https://github.com/printfn/fend/releases/download/v{version}/fend-{version}-windows-x64-exe.zip',
		'https://github.com/printfn/fend/releases/download/v{version}/fend-{version}-windows-x64.msi',
	],
});
