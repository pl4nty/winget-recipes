export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Subhransu-De',
		repo: 'ControlFreak',
	},
	urls: [
		'https://github.com/Subhransu-De/ControlFreak/releases/download/v{version}/ControlFreak-{version}.exe',
	],
});
