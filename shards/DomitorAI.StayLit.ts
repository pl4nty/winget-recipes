export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DomitorAI',
		repo: 'staylit',
	},
	urls: [
		'https://github.com/DomitorAI/staylit/releases/download/v{version}/StayLit.exe',
	],
});
