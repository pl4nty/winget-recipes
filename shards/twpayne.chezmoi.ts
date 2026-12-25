export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'twpayne',
		repo: 'chezmoi',
	},
	urls: [
		'https://github.com/twpayne/chezmoi/releases/download/v{version}/chezmoi_{version}_windows_i386.zip',
		'https://github.com/twpayne/chezmoi/releases/download/v{version}/chezmoi_{version}_windows_amd64.zip',
		'https://github.com/twpayne/chezmoi/releases/download/v{version}/chezmoi_{version}_windows_arm64.zip',
		'https://github.com/twpayne/chezmoi/releases/download/v{version}/chezmoi-windows-amd64.exe',
	],
});
