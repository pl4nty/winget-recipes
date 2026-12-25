export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://krita.org/en/download/',
		regex:
			/https:\/\/download\.kde\.org\/stable\/krita\/KritaShellExtension\-v(\d+(?:\.\d+)+)b\-setup\.exe/i,
	},
	urls: [
		{
			url: 'https://download.kde.org/stable/krita/KritaShellExtension-v{version}b-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
