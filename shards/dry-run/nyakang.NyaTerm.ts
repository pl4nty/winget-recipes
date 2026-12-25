export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nyakang',
		repo: 'nyaterm',
	},
	urls: [
		'https://github.com/nyakang/nyaterm/releases/download/v{version}/NyaTerm_{version}_windows_x64-setup.exe',
		'https://github.com/nyakang/nyaterm/releases/download/v{version}/NyaTerm_{version}_windows_arm64-setup.exe',
		'https://github.com/nyakang/nyaterm/releases/download/v{version}/NyaTerm_{version}_windows_x64.msi',
		'https://github.com/nyakang/nyaterm/releases/download/v{version}/NyaTerm_{version}_windows_arm64.msi',
	],
});
