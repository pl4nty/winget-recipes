export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LovelessCodes',
		repo: 'StoryForge',
		method: 'api-sort',
		tagRegex: /^storyforge-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/LovelessCodes/StoryForge/releases/download/{github.rawTag}/Story.Forge_{version}_x64-setup.exe',
	],
});
