export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moonfin-Client',
		repo: 'Moonfin-Core',
	},
	urls: [
		'https://github.com/Moonfin-Client/Moonfin-Core/releases/download/{version}/Moonfin_Windows_v{version}.exe',
		'https://github.com/Moonfin-Client/Moonfin-Core/releases/download/{version}/Moonfin_WindowsARM64_v{version}.exe',
	],
});
