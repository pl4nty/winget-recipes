export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenAEC-Foundation',
		repo: 'open-pdf-studio',
	},
	urls: [
		'https://github.com/OpenAEC-Foundation/open-pdf-studio/releases/download/v{version}/Open.PDF.Studio_{version}_x64_user-setup.exe',
		'https://github.com/OpenAEC-Foundation/open-pdf-studio/releases/download/v{version}/Open.PDF.Studio_{version}_x64-setup.exe',
	],
});
