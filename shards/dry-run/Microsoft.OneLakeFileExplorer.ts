export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 105_222,
	},
	urls: [
		'https://download.microsoft.com/download/143fe9b7-9e20-4683-961e-656261c16943/OneLake_{version}.msix',
		{
			url: 'https://download.microsoft.com/download/143fe9b7-9e20-4683-961e-656261c16943/OneLake_{version}.msix?p',
			overrides: { Architecture: 'x64' },
		},
	],
});
