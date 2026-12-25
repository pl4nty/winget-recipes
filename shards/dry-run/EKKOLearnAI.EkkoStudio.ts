export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EKKOLearnAI',
		repo: 'ekko-studio',
	},
	urls: [
		'https://github.com/EKKOLearnAI/ekko-studio/releases/download/v{version}/Ekko.Studio-{version}-x64.exe',
	],
});
