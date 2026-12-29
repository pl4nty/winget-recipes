export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gitlab.com/drrakendu78/Stelliverse/-/releases/v6.2.4',
		regex: /Stelliverse\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://gitlab.com/drrakendu78/Stelliverse/-/releases/v{version}/downloads/Stelliverse_{version}_x64-setup.exe',
	],
});
