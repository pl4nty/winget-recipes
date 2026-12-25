export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RawTherapee',
		repo: 'RawTherapee',
	},
	urls: [
		'https://github.com/RawTherapee/RawTherapee/releases/download/{version}/RawTherapee_{version}_win64_x86_64_release.exe',
		'https://github.com/RawTherapee/RawTherapee/releases/download/{version}/RawTherapee_{version}_win64_arm64_release.exe',
	],
});
