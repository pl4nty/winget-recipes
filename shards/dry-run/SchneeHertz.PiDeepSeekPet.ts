export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SchneeHertz',
		repo: 'pi-deepseek-pet',
	},
	urls: [
		'https://github.com/SchneeHertz/pi-deepseek-pet/releases/download/v{version}/Pi-DeepSeek-Pet-{version}-Setup.exe',
	],
});
