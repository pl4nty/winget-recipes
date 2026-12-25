export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'astral-sh',
		repo: 'rye',
	},
	urls: [
		'https://github.com/astral-sh/rye/releases/download/{version}/rye-x86-windows.exe',
		'https://github.com/astral-sh/rye/releases/download/{version}/rye-x86_64-windows.exe',
	],
});
