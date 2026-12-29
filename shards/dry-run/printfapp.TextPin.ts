export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'printfapp',
		repo: 'TextPin',
	},
	urls: [
		'https://github.com/printfapp/TextPin/releases/download/v{version}/TextPin_{version}_x64-setup.exe',
		'https://github.com/printfapp/TextPin/releases/download/v{version}/TextPin_{version}_x64_en-US.msi',
	],
});
