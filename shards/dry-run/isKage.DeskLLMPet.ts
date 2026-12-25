export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'isKage',
		repo: 'desk-llm-pet',
	},
	urls: [
		'https://github.com/isKage/desk-llm-pet/releases/download/v{version}/DeskLLMPet.Setup.{version}.exe',
	],
});
