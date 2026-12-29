export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rezwanul-Haque',
		repo: 'byteTable',
	},
	urls: [
		'https://github.com/Rezwanul-Haque/byteTable/releases/download/v{version}/ByteTable_{version}_x64-setup.exe',
	],
});
