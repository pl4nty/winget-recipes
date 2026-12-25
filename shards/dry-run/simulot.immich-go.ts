export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'simulot',
		repo: 'immich-go',
	},
	urls: [
		'https://github.com/simulot/immich-go/releases/download/v{version}/immich-go_Windows_x86_64.zip',
		'https://github.com/simulot/immich-go/releases/download/v{version}/immich-go_Windows_arm64.zip',
	],
});
