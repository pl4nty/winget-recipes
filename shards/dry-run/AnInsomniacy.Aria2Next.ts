export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnInsomniacy',
		repo: 'aria2-next',
	},
	urls: [
		'https://github.com/AnInsomniacy/aria2-next/releases/download/v{version}/aria2-next-{version}-windows-x86_64.exe',
		'https://github.com/AnInsomniacy/aria2-next/releases/download/v{version}/aria2-next-{version}-windows-arm64.exe',
	],
});
