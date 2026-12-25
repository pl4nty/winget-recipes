export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tom-englert',
		repo: 'RegionToShare',
	},
	urls: [
		'https://github.com/tom-englert/RegionToShare/releases/download/{version}/RegionToShare.exe',
		'https://github.com/tom-englert/RegionToShare/releases/download/{version}/RegionToShare-arm64.exe',
	],
});
