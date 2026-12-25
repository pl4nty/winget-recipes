export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vicinaehq',
		repo: 'vicinae',
	},
	urls: ['https://github.com/vicinaehq/vicinae/releases/download/v{version}/vicinae-x64-setup.exe'],
});
