export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abdulaziz-Faqihi',
		repo: 'Nidaa',
	},
	urls: [
		{
			url: 'https://github.com/Abdulaziz-Faqihi/Nidaa/releases/download/{github.rawTag}/NidaaSetup_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
