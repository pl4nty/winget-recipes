export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anujj87',
		repo: 'AIVoiceStudio',
	},
	urls: [
		'https://github.com/anujj87/AIVoiceStudio/releases/download/v{version}/AI-Voice-Studio-v-{version|.|-}-Setup-x64.exe',
	],
});
