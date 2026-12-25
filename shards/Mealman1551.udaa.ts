export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mealman1551',
		repo: 'Udaa',
	},
	urls: [
		'https://github.com/Mealman1551/Udaa/releases/download/{version}/udaa_{version}_amd64_setup.exe',
	],
});
