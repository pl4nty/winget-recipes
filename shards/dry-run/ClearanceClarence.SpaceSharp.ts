export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpaceSharpApp',
		repo: 'SpaceSharp',
	},
	urls: [
		'https://github.com/SpaceSharpApp/SpaceSharp/releases/download/{version}/SpaceSharp-win-x86-Setup.exe',
		'https://github.com/SpaceSharpApp/SpaceSharp/releases/download/{version}/SpaceSharp-win-x64-Setup.exe',
		'https://github.com/SpaceSharpApp/SpaceSharp/releases/download/{version}/SpaceSharp-win-x86.msi',
		'https://github.com/SpaceSharpApp/SpaceSharp/releases/download/{version}/SpaceSharp-win-x64.msi',
	],
});
