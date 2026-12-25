export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnkioTomas',
		repo: 'penna-markdown-desktop',
	},
	urls: [
		'https://github.com/AnkioTomas/penna-markdown-desktop/releases/download/v{version}/Penna.Markdown_{version}_x64-setup.exe',
		'https://github.com/AnkioTomas/penna-markdown-desktop/releases/download/v{version}/Penna.Markdown_{version}_x64_en-US.msi',
	],
});
